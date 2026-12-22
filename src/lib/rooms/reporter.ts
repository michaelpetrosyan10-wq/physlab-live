import { HEARTBEAT_MS, type RoomService, type SaveResult, type StudentReport } from "./types";

const RETRY_MS = 3_000;

/**
 * Sends one student's progress to the room. Only one request runs at a time and
 * only the newest report matters, so a slow network cannot deliver reports out
 * of order. Failed sends are retried, and a repeat every so often shows the
 * teacher that the student is still there.
 */
export class StudentReporter {
  private latest: StudentReport | null = null;
  private changed = false;
  private sending = false;
  private running = false;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private service: Pick<RoomService, "saveStudent">,
    private code: string,
    private onRejected: (reason: Exclude<SaveResult, "ok">) => void,
  ) {}

  start() {
    this.running = true;
    void this.flush();
  }

  stop() {
    this.running = false;
    clearTimeout(this.timer);
  }

  send(report: StudentReport) {
    this.latest = report;
    this.changed = true;
    void this.flush();
  }

  private flush = async (): Promise<void> => {
    if (!this.running || this.sending || !this.latest) return;
    clearTimeout(this.timer);
    this.sending = true;
    this.changed = false;
    let wait = HEARTBEAT_MS;
    try {
      const result = await this.service.saveStudent(this.code, this.latest);
      if (result !== "ok" && this.running) {
        this.running = false;
        this.onRejected(result);
      }
    } catch {
      wait = RETRY_MS;
    }
    this.sending = false;
    if (!this.running) return;
    if (this.changed && wait !== RETRY_MS) void this.flush();
    else this.timer = setTimeout(this.flush, wait);
  };
}
