import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StudentReporter } from "../reporter";
import { HEARTBEAT_MS, type SaveResult, type StudentReport } from "../types";

const report = (status: StudentReport["status"]): StudentReport => ({
  id: "a", nickname: "Ada", round: 1, status, module: "projectile", prediction: null, hypothesis: "", actual: null,
});

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

function setup() {
  const saveStudent = vi.fn<(code: string, r: StudentReport) => Promise<SaveResult>>().mockResolvedValue("ok");
  const rejected = vi.fn();
  return { saveStudent, rejected, reporter: new StudentReporter({ saveStudent }, "123456", rejected) };
}

describe("StudentReporter", () => {
  it("skips to the newest report when the network is slow", async () => {
    const { saveStudent, reporter } = setup();
    let finish: (result: SaveResult) => void = () => {};
    saveStudent.mockImplementationOnce(() => new Promise((resolve) => (finish = resolve)));
    reporter.start();
    reporter.send(report("ready"));
    reporter.send(report("running"));
    reporter.send(report("done"));
    finish("ok");
    await vi.advanceTimersByTimeAsync(0);
    expect(saveStudent.mock.calls.map(([, r]) => r.status)).toEqual(["ready", "done"]);
    reporter.stop();
  });

  it("retries after a failure, then keeps a heartbeat", async () => {
    const { saveStudent, reporter } = setup();
    saveStudent.mockRejectedValueOnce(new Error("offline"));
    reporter.start();
    reporter.send(report("done"));
    await vi.advanceTimersByTimeAsync(3_000);
    expect(saveStudent).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(HEARTBEAT_MS);
    expect(saveStudent).toHaveBeenCalledTimes(3);
    reporter.stop();
    await vi.advanceTimersByTimeAsync(HEARTBEAT_MS * 3);
    expect(saveStudent).toHaveBeenCalledTimes(3);
  });

  it("stops for good once the room turns the student away", async () => {
    const { saveStudent, rejected, reporter } = setup();
    saveStudent.mockResolvedValue("removed");
    reporter.start();
    reporter.send(report("ready"));
    await vi.advanceTimersByTimeAsync(HEARTBEAT_MS * 2);
    expect(rejected).toHaveBeenCalledExactlyOnceWith("removed");
    expect(saveStudent).toHaveBeenCalledTimes(1);
  });
});
