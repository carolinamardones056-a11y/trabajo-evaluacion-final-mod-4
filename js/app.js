class AdminUsuarios {
  constructor(url) {
    this.url = url;
    this.usuarios = [];
    this.cargado = false;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", this.url, true);

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          this.usuarios = JSON.parse(xhr.responseText);
          this.cargado = true;
          console.log("✅ Data cargada:", this.usuarios);
          this._setEstado(true);
        } catch (e) {
          console.error("❌ Error parseando JSON:", e);
          this._setEstado(false);
        }
      } else {
        console.error("❌ Error HTTP:", xhr.status);
        this._setEstado(false);
      }
    };

    xhr.onerror = () => {
      console.error("❌ Error de red en XHR.");
      this._setEstado(false);
    };

    xhr.send();
  }

  _setEstado(ok) {
    const el = document.getElementById("estado");
    if (!el) return;
    if (ok) {
      el.textContent = "Listo ✅";
      el.classList.remove("bad");
      el.classList.add("ok");
    } else {
      el.textContent = "Error al cargar ❌";
      el.classList.remove("ok");
      el.classList.add("bad");
    }
  }

  _asegurarCargado() {
    if (!this.cargado) {
      console.warn("⚠️ Aún no carga la data. Intenta de nuevo en un momento.");
      return false;
    }
    return true;
  }

  _pedirNombre() {
    const nombre = prompt("Ingresa el nombre del usuario (ej: Leanne Graham):");
    if (!nombre) return null;
    return nombre.trim();
  }

  _buscarPorNombre(nombre) {
 
    const target = nombre.toLowerCase();
    return this.usuarios.find(u => u.name.toLowerCase() === target) || null;
  }

  _usuarioNoEncontrado(nombre) {
    console.warn(`❌ Usuario no encontrado: "${nombre}"`);
    console.info("Nombres disponibles:", this.usuarios.map(u => u.name));
  }

  listarNombres() {
    if (!this._asegurarCargado()) return;
    console.log("📋 Nombres de usuarios:");
    this.usuarios.forEach(u => console.log("-", u.name));
  }

  infoBasicaPorNombre() {
    if (!this._asegurarCargado()) return;
    const nombre = this._pedirNombre();
    if (!nombre) return;

    const u = this._buscarPorNombre(nombre);
    if (!u) return this._usuarioNoEncontrado(nombre);

    console.log(`👤 Info básica de ${u.name}:`);
    console.log("username:", u.username);
    console.log("email:", u.email);
  }

  direccionPorNombre() {
    if (!this._asegurarCargado()) return;
    const nombre = this._pedirNombre();
    if (!nombre) return;

    const u = this._buscarPorNombre(nombre);
    if (!u) return this._usuarioNoEncontrado(nombre);

    console.log(`📍 Dirección de ${u.name}:`);
    const a = u.address;
    console.log("street:", a.street);
    console.log("suite:", a.suite);
    console.log("city:", a.city);
    console.log("zipcode:", a.zipcode);
    console.log("geo.lat:", a.geo?.lat);
    console.log("geo.lng:", a.geo?.lng);
  }

  infoAvanzadaPorNombre() {
    if (!this._asegurarCargado()) return;
    const nombre = this._pedirNombre();
    if (!nombre) return;

    const u = this._buscarPorNombre(nombre);
    if (!u) return this._usuarioNoEncontrado(nombre);

    console.log(`🧾 Info avanzada de ${u.name}:`);
    console.log("phone:", u.phone);
    console.log("website:", u.website);

    console.log("company.name:", u.company?.name);
    console.log("company.catchPhrase:", u.company?.catchPhrase);
    console.log("company.bs:", u.company?.bs);
  }
  listarCompaniasYFrase() {
    if (!this._asegurarCargado()) return;
    console.log("🏢 Compañías + catchphrase:");
    this.usuarios.forEach(u => {
      console.log(`- ${u.company?.name} — "${u.company?.catchPhrase}"`);
    });
  }
  listarNombresOrdenados() {
    if (!this._asegurarCargado()) return;

    const ordenados = [...this.usuarios]
      .map(u => u.name)
      .sort((a, b) => a.localeCompare(b, "es"));

    console.log("🔤 Nombres ordenados A→Z:");
    ordenados.forEach(n => console.log("-", n));
  }
}
const admin = new AdminUsuarios("https://jsonplaceholder.typicode.com/users");

document.getElementById("btnNombres").addEventListener("click", () => admin.listarNombres());
document.getElementById("btnBasica").addEventListener("click", () => admin.infoBasicaPorNombre());
document.getElementById("btnDireccion").addEventListener("click", () => admin.direccionPorNombre());
document.getElementById("btnAvanzada").addEventListener("click", () => admin.infoAvanzadaPorNombre());
document.getElementById("btnCompanias").addEventListener("click", () => admin.listarCompaniasYFrase());
document.getElementById("btnOrdenados").addEventListener("click", () => admin.listarNombresOrdenados());
