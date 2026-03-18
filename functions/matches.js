exports.handler = async function(event) {
  try {
    const competition = event.queryStringParameters?.competition || "SA";
    const date = event.queryStringParameters?.date || new Date().toISOString().slice(0,10);
    const url = `https://api.football-data.org/v4/competitions/${competition}/matches?dateFrom=${date}&dateTo=${date}`;
    const res = await fetch(url, {
      headers: { "X-Auth-Token": "689f394469d84956aadf2ee35e8b21" }
    });
    const data = await res.json();
    return {
      statusCode: res.status,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ matches: data.matches || [] })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: String(err.message || err) })
    };
  }
};
