import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Inject, Injectable, Optional } from "@angular/core";
import { REQUEST } from "@nguniversal/express-engine/tokens";
import { Observable } from "rxjs";

interface IncomingRequest {
  protocol: string;
  get(name: string): string | undefined;
}

/** Host-side API used when prerendering, or when API_ORIGIN is unset. */
const DEFAULT_API_ORIGIN = "http://127.0.0.1:5000";

/**
 * Node has no page origin, so server-side renders need an absolute /api URL.
 * API_ORIGIN calls the API directly. Local Docker sets it to the Compose service,
 * because the page host there is the Angular server and has no /api proxy.
 * With no API_ORIGIN, follow the incoming host so production's proxy can split /api.
 */
@Injectable()
export class ServerApiInterceptor implements HttpInterceptor {
  constructor(@Optional() @Inject(REQUEST) private request: IncomingRequest | null) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!req.url.startsWith("/api/")) {
      return next.handle(req);
    }
    return next.handle(req.clone({ url: this.origin() + req.url }));
  }

  private origin(): string {
    const configured = process.env["API_ORIGIN"]?.trim().replace(/\/$/, "");
    if (configured) return configured;
    if (!this.request) return DEFAULT_API_ORIGIN;
    const protocol = (this.request.get("x-forwarded-proto") || this.request.protocol || "https")
      .split(",")[0]
      .trim();
    const host = (this.request.get("x-forwarded-host") || this.request.get("host") || "")
      .split(",")[0]
      .trim();
    if (!protocol || !host) return DEFAULT_API_ORIGIN;
    return `${protocol}://${host}`;
  }
}
