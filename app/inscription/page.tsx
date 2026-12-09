import SignupForm from "./SignupForm";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string; role?: string }> }) {
  const { next, role } = await searchParams;
  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">BIENVENUE</span><h1>Créer <em>votre compte.</em></h1><p>Un compte voyageur pour réserver, ou un compte hôte pour présenter votre logement.</p></div>
    <SignupForm next={next || ""} initialRole={role === "hote" ? "HOST" : "TRAVELER"} />
  </div></main>;
}
