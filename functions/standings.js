exports.handler = async function(event) {
  try {
    const competition = event.queryStringParameters?.competition || "SA";
    const url = `https://api.football-data.org/v4/competitions/${competition}/standings`;
    const res = await fetch(url, {
      headers: { "X-Auth-Token": "689f394469d84956aadf2ee35e8b21" }
    });
    const data = await res.json();
    const table = (data.standings || []).find(s => s.type === "TOTAL")?.table || data.standings?.[0]?.table || [];
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ table })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: String(err.message || err) })
    };
  }
};
