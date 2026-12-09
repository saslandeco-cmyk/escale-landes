import LoginForm from "./LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">CONTENT DE VOUS REVOIR</span><h1>Connexion <em>à votre compte.</em></h1><p>Accédez à vos réservations ou à votre tableau de bord hôte.</p></div>
    <LoginForm next={next || ""} />
  </div></main>;
}
