type TrackingEvent =
  | { event: "cta_click"; cta_text: string }
  | {
      event: "lead_ozavo";
      form_name: "demonstracao_ozavo";
      event_id?: string | undefined;
      utm_source: string;
      utm_medium: string;
      utm_campaign: string;
      utm_content: string;
    };

export function pushDataLayer(event: TrackingEvent) {
  if (typeof window === "undefined") return;
  try {
    const trackingWindow = window as Window & { dataLayer?: unknown[] };
    trackingWindow.dataLayer = trackingWindow.dataLayer || [];
    trackingWindow.dataLayer.push(event);
  } catch {
    // Tracking must never interrupt navigation or a successful form submission.
  }
}
