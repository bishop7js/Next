export const dynamic = "force-dynamic";

async function getRandomUser() {
  const res = await fetch("https://randomuser.me/api/", { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to fetch random user");
  }
  const data = await res.json();
  return data.results[0];
}

export default async function RandomUserPage() {
  const user = await getRandomUser();
  const name = `${user.name.title} ${user.name.first} ${user.name.last}`;
  const email = user.email;
  const picture =
    user.picture?.large || user.picture?.medium || user.picture?.thumbnail;

  return (
    <main>
      <h1>Random User</h1>
      <section style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {picture ? (
          <img
            src={picture}
            alt={name}
            width={96}
            height={96}
            style={{ borderRadius: 8 }}
          />
        ) : null}
        <div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{name}</div>
          <div style={{ color: "#444" }}>{email}</div>
        </div>
      </section>
      <section style={{ marginTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="/random-user"
            style={{
              display: "inline-block",
              padding: "8px 12px",
              background: "#111",
              color: "#fff",
              borderRadius: 6,
              textDecoration: "none",
            }}
          >
            Refresh
          </a>
          <a
            href="/"
            style={{
              display: "inline-block",
              padding: "8px 12px",
              background: "#111",
              color: "#fff",
              borderRadius: 6,
              textDecoration: "none",
            }}
          >
            Back
          </a>
        </div>
      </section>
    </main>
  );
}
