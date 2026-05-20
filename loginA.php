<?php
header('Location: index.html');
exit;
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Admin Login</title>
  <style>
    :root{
      --bg1:#0b1220;
      --bg2:#0e1a33;
      --card:#0f1b34cc;
      --cardSolid:#0f1b34;
      --text:#e7edf7;
      --muted:#a9b7d0;
      --line:#223457;
      --primary:#6ea8fe;
      --primary2:#4c7dff;
      --danger:#ff6b6b;
      --shadow: 0 20px 60px rgba(0,0,0,.55);
      --radius: 18px;
    }

    *{box-sizing:border-box}
    html,body{height:100%}
    body{
      margin:0;
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Noto Sans", "Liberation Sans", sans-serif;
      color:var(--text);
      background:
        radial-gradient(1000px 600px at 10% 10%, rgba(110,168,254,.22), transparent 55%),
        radial-gradient(900px 700px at 90% 20%, rgba(76,125,255,.18), transparent 55%),
        linear-gradient(180deg, var(--bg1), var(--bg2));
      display:grid;
      place-items:center;
      padding:24px;
      overflow:hidden;
    }

    /* subtle animated backdrop */
    .orb{
      position:absolute;
      inset:auto;
      width:520px;
      height:520px;
      border-radius:999px;
      filter: blur(60px);
      opacity:.22;
      transform: translate3d(0,0,0);
      animation: float 10s ease-in-out infinite;
      pointer-events:none;
    }
    .orb.one{left:-180px; top:-160px; background: rgba(110,168,254,.9); animation-duration: 12s;}
    .orb.two{right:-220px; top:40px; background: rgba(76,125,255,.9); animation-duration: 14s;}
    .orb.three{left:30%; bottom:-260px; background: rgba(255,255,255,.30); animation-duration: 16s; opacity:.12;}

    @keyframes float{
      0%,100%{transform: translate(0,0) scale(1)}
      50%{transform: translate(0,-18px) scale(1.03)}
    }

    .wrap{
      width:min(460px, 100%);
      display:grid;
      grid-template-columns: 1fr;
      gap:22px;
      align-items:stretch;
    }

    .card{
      border:1px solid rgba(255,255,255,.10);
      border-radius: var(--radius);
      background: linear-gradient(180deg, rgba(15,27,52,.72), rgba(15,27,52,.42));
      box-shadow: var(--shadow);
      padding:26px;
      animation: enter .75s ease-out both;
      animation-delay: .05s;
      position:relative;
      overflow:hidden;
    }

    @keyframes enter{
      from{opacity:0; transform: translateY(12px)}
      to{opacity:1; transform: translateY(0)}
    }

    .cardHeader{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:16px;
      margin-bottom:16px;
    }
    .cardHeader h2{
      margin:0;
      font-size:1.15rem;
      letter-spacing:.01em;
    }
    .cardHeader p{
      margin:6px 0 0;
      color:var(--muted);
      font-size:.95rem;
      line-height:1.4;
    }

    form{display:grid; gap:14px; margin-top:10px;}

    label{
      font-size:.92rem;
      color: rgba(231,237,247,.88);
      display:block;
      margin:0 0 6px;
    }

    .field{
      display:grid;
      gap:6px;
    }

    input{
      width:100%;
      padding:12px 12px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,.14);
      background: rgba(8,13,26,.55);
      color: var(--text);
      outline: none;
      transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease;
    }

    input::placeholder{color: rgba(169,183,208,.65)}

    input:focus{
      border-color: rgba(110,168,254,.55);
      box-shadow: 0 0 0 4px rgba(110,168,254,.18);
      transform: translateY(-1px);
    }

    .row{
      display:flex;
      gap:12px;
      align-items:center;
      justify-content:space-between;
      margin-top:4px;
      flex-wrap:wrap;
    }

    .hint{
      color: var(--muted);
      font-size: .86rem;
    }

    .btn{
      width:100%;
      padding:12px 14px;
      border:0;
      border-radius: 12px;
      cursor:pointer;
      background: linear-gradient(135deg, var(--primary), var(--primary2));
      color:#0b1220;
      font-weight:700;
      letter-spacing:.01em;
      transition: transform .15s ease, filter .15s ease, box-shadow .15s ease;
      box-shadow: 0 10px 30px rgba(76,125,255,.22);
    }

    .btn:hover{transform: translateY(-1px); filter: brightness(1.02)}
    .btn:active{transform: translateY(0); filter: brightness(.98)}

    .alert{
      border:1px solid rgba(255,107,107,.42);
      background: rgba(255,107,107,.10);
      color: rgba(255,220,220,.98);
      padding:10px 12px;
      border-radius: 12px;
      display:flex;
      gap:10px;
      align-items:flex-start;
      animation: shake .28s ease-in-out 1;
    }

    .dot{
      width:10px;
      height:10px;
      border-radius:99px;
      margin-top:5px;
      background: var(--danger);
      box-shadow: 0 0 0 4px rgba(255,107,107,.16);
      flex:0 0 auto;
    }

    @keyframes shake{
      0%{transform: translateX(0)}
      30%{transform: translateX(-4px)}
      60%{transform: translateX(4px)}
      100%{transform: translateX(0)}
    }

    .footer{
      margin-top:14px;
      color: rgba(169,183,208,.72);
      font-size: .82rem;
      text-align:center;
    }

    .divider{
      height:1px;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,.10), transparent);
      margin:14px 0;
    }

    /* responsive */
    @media (max-width: 860px){
      .wrap{grid-template-columns: 1fr;}
    }

    /* accessibility: reduce motion */
    @media (prefers-reduced-motion: reduce){
      .orb{animation:none}
      .brand,.card{animation:none}
      input,.btn{transition:none}
      .alert{animation:none}
    }
  </style>
</head>
<body>
  <div class="orb one" aria-hidden="true"></div>
  <div class="orb two" aria-hidden="true"></div>
  <div class="orb three" aria-hidden="true"></div>

  <main class="wrap" role="main">
    <section class="card" aria-label="Login form">
      <div class="cardHeader">
        <div>
          <h2>Admin Login</h2>
          <p>Enter your email and password.</p>
        </div>
      </div>

      <div class="footer">&copy; 2026 &middot; Internal Portal</div>
    </section>
  </main>
</body>
</html>

