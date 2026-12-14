function ver(id, b) 
{
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    b.classList.add('active');
}

function voz() {
    document.getElementById('vozMsg').innerText = '🎙️ Escuchado: "Prácticas UX remoto sin experiencia"';
    document.getElementById('q1').value = 'Prácticas UX remoto';
    }

function fil(t, c) {
    document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    document.getElementById('tit1').innerText = t === 'Todo' ? 'Practicante Preprofesional UX/UI' : 'Oferta filtrada: ' + t;
}

let p = true;
function priv() {
    p = !p;
    document.getElementById('pTxt').innerText = p ? 'Solo empresas verificadas' : 'Público para reclutadores';
}

function xai() {
    const s = document.getElementById('r1').value;
    const r = document.getElementById('r2').value;
    document.getElementById('v1').innerText = s + '%';
    document.getElementById('v2').innerText = r + '%';
    const m = Math.min(99, Math.round((+s + +r) / 2 + 10));
    document.getElementById('scB').innerText = m + '%';
    document.getElementById('xaiTxt').innerText = 'Vacante B lidera (' + m + '%) por tu prioridad de Salario (' + s + '%) y Remoto (' + r + '%).';
}

let sc = 1;
function zoom(d) {
    sc = Math.min(1.35, Math.max(0.9, sc + d));
    document.documentElement.style.setProperty('--sc', sc);
}

function glos() {
    const g = document.getElementById('gBox');
    g.style.display = g.style.display === 'block' ? 'none' : 'block';
}

function trad(v) {
    document.getElementById('hMsg').innerText = '';
    if (v === 'stock') {
        document.getElementById('secT').innerText = 'Sector compatible: Logística Digital y Control de Stock';
        document.getElementById('habT').innerText = 'Habilidad transferible: Orden de productos y registro de entradas/salidas.';
    } else if (v === 'ventas') {
        document.getElementById('secT').innerText = 'Sector compatible: Asesor Comercial Remoto';
        document.getElementById('habT').innerText = 'Habilidad transferible: Empatía, negociación y seguimiento de pedidos.';
    } else {
        document.getElementById('secT').innerText = 'Sector compatible: Soporte Técnico y Atención Digital';
        document.getElementById('habT').innerText = 'Habilidad transferible: Resolución de problemas y atención ordenada.';
    }
}

function hitl(ok) {
    const m = document.getElementById('hMsg');
    m.style.color = ok ? '#065F46' : '#B91C1C';
    m.innerText = ok ? '✓ Habilidad aceptada y guardada en tu perfil.' : '✕ Sugerencia descartada por el usuario.';
}
