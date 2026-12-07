import { getDestinationPage } from "@/lib/destinationPage";

// GET /api/destinations -> { countries: ["Australia", "Canada", ...] }
// The country names of the "Destination" menu (GET /api/destination-page in Strapi), in the same order.
// The registration form (AdmissionForm.js) runs in the browser and cannot ask Strapi itself (the token stays
// on the server), so it reads its "Preferred Study Destination" choices from here.
// countries is empty when Strapi sends none or cannot be reached; the form then keeps its built-in list.
export async function GET() {
  const { items } = await getDestinationPage();
  const countries = (items ?? []).map((country) => country.label.replace(/^Study in /, ""));
  return Response.json({ countries });
}
