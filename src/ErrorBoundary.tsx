import { Component, type ErrorInfo, type ReactNode } from "react";
import { t } from "./i18n";
import { sendErrorReport } from "./lib/reportError";
/** Last safety net. Visitors get a plain message; the technical text is folded away for whoever reports the problem. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { err: Error | null; sent: "idle" | "sending" | "sent" | "wait" | "err" }> {
  state = { err: null as Error | null, sent: "idle" as "idle" | "sending" | "sent" | "wait" | "err" };
  static getDerivedStateFromError(err: Error) { return { err }; }
  send = async () => { const { err } = this.state; if (!err) return; this.setState({ sent: "sending" }); this.setState({ sent: await sendErrorReport(err, location.hash.replace(/^#/, "") || "/") }); };
  componentDidCatch(err: Error, info: ErrorInfo) { console.error("FarmFrame crashed:", err, info.componentStack); }
  render() {
    const { err } = this.state;
    if (!err) return this.props.children;
    return (<main style={{ padding: "1.5rem", maxWidth: "50rem" }}><h1>{t("errTitle")}</h1>
      <p className="muted">{t("errBody")}</p>
      <p><button className="btn" onClick={() => location.reload()}>{t("errReload")}</button> <a className="btn" href="./">{t("errHome")}</a></p>
      <p><button className="btn" disabled={this.state.sent === "sending" || this.state.sent === "sent"} onClick={() => void this.send()}>{t("errReport")}</button> <span className="muted" role="status">{this.state.sent === "sent" ? t("errReportSent") : this.state.sent === "wait" ? t("errReportWait") : this.state.sent === "err" ? t("errReportFail") : t("errReportWhat")}</span></p>
      <details className="err-details"><summary>{t("errDetails")}</summary>
        <pre style={{ whiteSpace: "pre-wrap", color: "#C0524A" }}>{err.name}: {err.message}{"\n"}{err.stack}</pre></details></main>);
  }
}
