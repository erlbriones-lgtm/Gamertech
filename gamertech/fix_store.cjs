const fs = require('fs');
let code = fs.readFileSync('src/pages/StorePage.tsx', 'utf8');

code = code.replace(
  '<button\n                  className={`btn-cyber ${addedIndex === i ? \'added\' : \'\'}`}\n                  onClick={() => handleAddToCart(p, i)}\n                  aria-label={`Add ${p.name} to cart`}\n                >',
  '{(p.stock ?? 10) <= 0 ? (\n                  <button className="btn-cyber out-of-stock" disabled style={{ borderColor: "var(--danger)", color: "var(--danger)", cursor: "not-allowed" }}>\n                    <span className="btn-content">OUT OF STOCK</span>\n                  </button>\n                ) : (\n                  <button\n                    className={`btn-cyber ${addedIndex === i ? \'added\' : \'\'}`}\n                    onClick={() => handleAddToCart(p, i)}\n                    aria-label={`Add ${p.name} to cart`}\n                  >'
);

code = code.replace(
  'ACQUIRE\n                      </>\n                    )}\n                  </span>\n                </button>\n              </div>\n            </div>',
  'ACQUIRE\n                      </>\n                    )}\n                  </span>\n                </button>\n                )}\n              </div>\n            </div>'
);

fs.writeFileSync('src/pages/StorePage.tsx', code);
