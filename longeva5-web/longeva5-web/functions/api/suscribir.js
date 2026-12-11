// POST /api/suscribir  →  guarda la suscripción en Cloudflare D1 (binding "DB")
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const clean = (v, max = 200) => String(v ?? '').trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  let d;
  try { d = await request.json(); } catch { return json({ success: false, error: 'Solicitud no válida.' }, 400); }

  const f = {
    id_gama: parseInt(d.id_gama, 10),
    preferencia_perfiles: clean(d.preferencia_perfiles),
    objetivo: clean(d.objetivo),
    nombre: clean(d.nombre, 80),
    apellidos: clean(d.apellidos, 120),
    email: clean(d.email, 160).toLowerCase(),
    telefono: clean(d.telefono, 30),
    direccion: clean(d.direccion, 200),
    cp: clean(d.cp, 5),
    id_punto_b2b2c: d.id_punto_b2b2c ? parseInt(d.id_punto_b2b2c, 10) : null,
    es_vip: d.es_vip ? 1 : 0,
  };

  if (!(f.id_gama >= 1 && f.id_gama <= 4) || !f.nombre || !f.apellidos || !f.direccion || !f.preferencia_perfiles || !f.objetivo)
    return json({ success: false, error: 'Faltan datos obligatorios.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json({ success: false, error: 'Correo electrónico no válido.' }, 400);
  if (!/^\d{5}$/.test(f.cp)) return json({ success: false, error: 'Código postal no válido.' }, 400);
  if (!/^[\d\s+()-]{9,20}$/.test(f.telefono)) return json({ success: false, error: 'Teléfono no válido.' }, 400);

  // El anillo logístico se calcula en servidor (Madrid 28 y Toledo 45 → Anillo 1)
  const pre = f.cp.slice(0, 2);
  const tipo_entrega = (pre === '28' || pre === '45')
    ? 'Anillo 1: Flota Eléctrica Madrid / A-5'
    : 'Anillo 2: Frío Urgente 24h Nacional';

  try {
    const r = await env.DB.prepare(
      `INSERT INTO suscriptores (id_gama, preferencia_perfiles, objetivo, nombre, apellidos, email, telefono, direccion, cp, id_punto_b2b2c, es_vip, tipo_entrega)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(f.id_gama, f.preferencia_perfiles, f.objetivo, f.nombre, f.apellidos, f.email, f.telefono,
           f.direccion, f.cp, f.id_punto_b2b2c, f.es_vip, tipo_entrega).run();
    return json({ success: true, id_suscriptor: r.meta.last_row_id, tipo_entrega });
  } catch (e) {
    if (String(e).includes('UNIQUE')) return json({ success: false, error: 'Este correo ya tiene una suscripción.' }, 409);
    console.error(e);
    return json({ success: false, error: 'Error interno al guardar la suscripción.' }, 500);
  }
}
