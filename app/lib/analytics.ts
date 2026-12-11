declare global {
  interface Window { dataLayer?: Record<string, unknown>[]; }
}

// Deliberately exclude names, contact details, enquiry text, CVs and URL queries.
export function trackSuccessfulForm(application: boolean) {
  if (!window.dataLayer) return;
  window.dataLayer.push({ event: application ? "career_application_submit" : "generate_lead", form_id: application ? "application-form" : "enquiry-form" });
}
