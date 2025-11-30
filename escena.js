// ============================================
// VARIABLES GLOBALES
// ============================================
let escena, camara, renderizador, controles;
let snoopy, tulipanes = [];
let tiempo = 0;

// ============================================
// FUNCIÓN PRINCIPAL
// ============================================
function iniciar() {
    console.log("Iniciando escena 3D...");
    
    configurarEscena();
    configurarLuces();
    crearPiso();
    crearSnoopy();
    crearTulipanes();
    
    animar();
    
    console.log("¡Escena lista!");
}

window.addEventListener('load', iniciar);

// ============================================
// CONFIGURAR LA ESCENA
// ============================================
function configurarEscena() {
    escena = new THREE.Scene();
    escena.background = new THREE.Color(0xfff5e6);
    escena.fog = new THREE.Fog(0xfff5e6, 15, 30);
    
    camara = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camara.position.set(0, 4, 10);
    camara.lookAt(0, 0, 0);
    
    renderizador = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderizador.setSize(window.innerWidth, window.innerHeight);
    renderizador.shadowMap.enabled = true;
    renderizador.shadowMap.type = THREE.PCFSoftShadowMap;
    renderizador.toneMapping = THREE.ACESFilmicToneMapping;
    renderizador.toneMappingExposure = 1.2;
    
    const contenedor = document.getElementById('canvas-container');
    contenedor.appendChild(renderizador.domElement);
    
    // CONTROLES ORBITALES INTERACTIVOS
    controles = new THREE.OrbitControls(camara, renderizador.domElement);
    controles.enableDamping = true;
    controles.dampingFactor = 0.05;
    controles.minDistance = 5;
    controles.maxDistance = 20;
    controles.maxPolarAngle = Math.PI / 2 + 0.3;
    controles.minPolarAngle = 0.2;
    controles.target.set(0, 1.5, 0);
    controles.enablePan = true;
    controles.panSpeed = 0.5;
    controles.rotateSpeed = 0.7;
    controles.zoomSpeed = 1.0;
    controles.update();
    
    window.addEventListener('resize', function() {
        camara.aspect = window.innerWidth / window.innerHeight;
        camara.updateProjectionMatrix();
        renderizador.setSize(window.innerWidth, window.innerHeight);
    });
}

// ============================================
// CONFIGURAR LUCES (ULTRA REALISTAS)
// ============================================
function configurarLuces() {
    const luzAmbiental = new THREE.AmbientLight(0xffffff, 0.5);
    escena.add(luzAmbiental);
    
    const luzDireccional = new THREE.DirectionalLight(0xfff5e0, 1.2);
    luzDireccional.position.set(8, 15, 8);
    luzDireccional.castShadow = true;
    luzDireccional.shadow.mapSize.width = 4096;
    luzDireccional.shadow.mapSize.height = 4096;
    luzDireccional.shadow.camera.left = -15;
    luzDireccional.shadow.camera.right = 15;
    luzDireccional.shadow.camera.top = 15;
    luzDireccional.shadow.camera.bottom = -15;
    luzDireccional.shadow.camera.near = 0.5;
    luzDireccional.shadow.camera.far = 50;
    luzDireccional.shadow.bias = -0.0005;
    luzDireccional.shadow.normalBias = 0.02;
    escena.add(luzDireccional);
    
    const luzRelleno = new THREE.DirectionalLight(0xb4d7ff, 0.4);
    luzRelleno.position.set(-5, 8, -5);
    escena.add(luzRelleno);
    
    const luzHemisferica = new THREE.HemisphereLight(0xffffbb, 0x080820, 0.6);
    escena.add(luzHemisferica);
    
    const luzAcentoRosa = new THREE.PointLight(0xff69b4, 0.8, 12);
    luzAcentoRosa.position.set(-3, 3, 0);
    escena.add(luzAcentoRosa);
    
    const luzAcentoAmarilla = new THREE.PointLight(0xffd700, 0.8, 12);
    luzAcentoAmarilla.position.set(3, 3, 0);
    escena.add(luzAcentoAmarilla);
}

// ============================================
// CREAR PISO
// ============================================
function crearPiso() {
    const geometriaPiso = new THREE.CylinderGeometry(8, 8, 0.4, 64);
    const materialPiso = new THREE.MeshStandardMaterial({
        color: 0xa8d5ba,
        roughness: 0.9,
        metalness: 0.0,
        flatShading: false
    });
    
    const piso = new THREE.Mesh(geometriaPiso, materialPiso);
    piso.position.y = -0.2;
    piso.receiveShadow = true;
    escena.add(piso);
    
    for (let i = 0; i < 100; i++) {
        const geoBrizna = new THREE.ConeGeometry(0.02, 0.15, 4);
        const matBrizna = new THREE.MeshStandardMaterial({
            color: Math.random() > 0.5 ? 0x4a8b3d : 0x5a9b4d,
            roughness: 0.9
        });
        const brizna = new THREE.Mesh(geoBrizna, matBrizna);
        
        const angulo = Math.random() * Math.PI * 2;
        const radio = Math.random() * 5;
        brizna.position.set(
            Math.cos(angulo) * radio,
            0.075,
            Math.sin(angulo) * radio
        );
        brizna.rotation.z = (Math.random() - 0.5) * 0.3;
        brizna.receiveShadow = true;
        escena.add(brizna);
    }
}

// ============================================
// CREAR SNOOPY (ALTA CALIDAD)
// ============================================
function crearSnoopy() {
    snoopy = new THREE.Group();
    
    const matBlanco = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.15,
        metalness: 0.0,
        flatShading: false,
        emissive: 0x111111,
        emissiveIntensity: 0.03
    });
    
    const matNegro = new THREE.MeshStandardMaterial({ 
        color: 0x000000,
        roughness: 0.25,
        metalness: 0.15,
        flatShading: false
    });
    
    const matRojo = new THREE.MeshStandardMaterial({ 
        color: 0xff0000,
        roughness: 0.15,
        metalness: 0.35,
        flatShading: false,
        emissive: 0x440000,
        emissiveIntensity: 0.15
    });
    
    const matAmarillo = new THREE.MeshStandardMaterial({ 
        color: 0xffd700,
        roughness: 0.05,
        metalness: 0.7,
        flatShading: false,
        emissive: 0x554400,
        emissiveIntensity: 0.25
    });
    
    const geoCuerpo = new THREE.SphereGeometry(0.8, 64, 64);
    const cuerpo = new THREE.Mesh(geoCuerpo, matBlanco);
    cuerpo.scale.set(1, 1.3, 0.9);
    cuerpo.position.y = 0.8;
    cuerpo.castShadow = true;
    cuerpo.receiveShadow = true;
    snoopy.add(cuerpo);
    
    const geoCabeza = new THREE.SphereGeometry(0.6, 64, 64);
    const cabeza = new THREE.Mesh(geoCabeza, matBlanco);
    cabeza.position.set(0, 1.9, 0.3);
    cabeza.scale.set(1.1, 1, 1.2);
    cabeza.castShadow = true;
    cabeza.receiveShadow = true;
    snoopy.add(cabeza);
    
    const geoHocico = new THREE.SphereGeometry(0.35, 64, 64);
    const hocico = new THREE.Mesh(geoHocico, matBlanco);
    hocico.position.set(0, 1.7, 0.9);
    hocico.scale.set(0.8, 0.7, 1.5);
    hocico.castShadow = true;
    hocico.receiveShadow = true;
    snoopy.add(hocico);
    
    const geoNariz = new THREE.SphereGeometry(0.15, 32, 32);
    const nariz = new THREE.Mesh(geoNariz, matNegro);
    nariz.position.set(0, 1.7, 1.4);
    nariz.castShadow = true;
    snoopy.add(nariz);
    
    const geoOreja = new THREE.SphereGeometry(0.35, 64, 64);
    
    const orejaIzq = new THREE.Mesh(geoOreja, matNegro);
    orejaIzq.position.set(-0.5, 2.2, 0.2);
    orejaIzq.scale.set(0.6, 1.2, 0.4);
    orejaIzq.rotation.z = -0.3;
    orejaIzq.castShadow = true;
    orejaIzq.receiveShadow = true;
    snoopy.add(orejaIzq);
    
    const orejaDer = new THREE.Mesh(geoOreja, matNegro);
    orejaDer.position.set(0.5, 2.2, 0.2);
    orejaDer.scale.set(0.6, 1.2, 0.4);
    orejaDer.rotation.z = 0.3;
    orejaDer.castShadow = true;
    orejaDer.receiveShadow = true;
    snoopy.add(orejaDer);
    
    const geoMancha = new THREE.SphereGeometry(0.5, 64, 64);
    const mancha = new THREE.Mesh(geoMancha, matNegro);
    mancha.position.set(0, 1.2, -0.4);
    mancha.scale.set(1.2, 0.8, 0.6);
    mancha.castShadow = true;
    mancha.receiveShadow = true;
    snoopy.add(mancha);
    
    const geoOjo = new THREE.SphereGeometry(0.08, 32, 32);
    
    const ojoIzq = new THREE.Mesh(geoOjo, matNegro);
    ojoIzq.position.set(-0.25, 2, 0.8);
    snoopy.add(ojoIzq);
    
    const ojoDer = new THREE.Mesh(geoOjo, matNegro);
    ojoDer.position.set(0.25, 2, 0.8);
    snoopy.add(ojoDer);
    
    const geoCollar = new THREE.TorusGeometry(0.45, 0.08, 32, 64);
    const collar = new THREE.Mesh(geoCollar, matRojo);
    collar.position.set(0, 1.5, 0.3);
    collar.rotation.x = Math.PI / 2;
    collar.castShadow = true;
    snoopy.add(collar);
    
    const geoChapa = new THREE.CircleGeometry(0.12, 64);
    const chapa = new THREE.Mesh(geoChapa, matAmarillo);
    chapa.position.set(0, 1.5, 0.75);
    snoopy.add(chapa);
    
    const geoPata = new THREE.CylinderGeometry(0.15, 0.18, 0.8, 32);
    
    const pataDelanteraIzq = new THREE.Mesh(geoPata, matBlanco);
    pataDelanteraIzq.position.set(-0.4, 0.4, 0.5);
    pataDelanteraIzq.castShadow = true;
    pataDelanteraIzq.receiveShadow = true;
    snoopy.add(pataDelanteraIzq);
    
    const pataDelanteraDer = new THREE.Mesh(geoPata, matBlanco);
    pataDelanteraDer.position.set(0.4, 0.4, 0.5);
    pataDelanteraDer.castShadow = true;
    pataDelanteraDer.receiveShadow = true;
    snoopy.add(pataDelanteraDer);
    
    const pataTraseraIzq = new THREE.Mesh(geoPata, matBlanco);
    pataTraseraIzq.position.set(-0.4, 0.4, -0.3);
    pataTraseraIzq.castShadow = true;
    pataTraseraIzq.receiveShadow = true;
    snoopy.add(pataTraseraIzq);
    
    const pataTraseraDer = new THREE.Mesh(geoPata, matBlanco);
    pataTraseraDer.position.set(0.4, 0.4, -0.3);
    pataTraseraDer.castShadow = true;
    pataTraseraDer.receiveShadow = true;
    snoopy.add(pataTraseraDer);
    
    const geoCola = new THREE.CylinderGeometry(0.12, 0.08, 0.6, 32);
    const cola = new THREE.Mesh(geoCola, matBlanco);
    cola.position.set(0, 1.2, -0.8);
    cola.rotation.x = -Math.PI / 3;
    cola.castShadow = true;
    cola.receiveShadow = true;
    snoopy.add(cola);
    
    const geoPuntaCola = new THREE.SphereGeometry(0.1, 32, 32);
    const puntaCola = new THREE.Mesh(geoPuntaCola, matNegro);
    puntaCola.position.set(0, 1.5, -1.1);
    puntaCola.castShadow = true;
    snoopy.add(puntaCola);
    
    snoopy.position.y = 0;
    snoopy.scale.set(1.2, 1.2, 1.2);
    escena.add(snoopy);
}

// ============================================
// CREAR TULIPANES (ULTRA REALISTAS)
// ============================================
function crearTulipanes() {
    const coloresFlores = [
        { base: 0xff1744, interior: 0xff5252 },
        { base: 0xff69b4, interior: 0xff8ec1 },
        { base: 0xffc107, interior: 0xffd54f },
        { base: 0xe91e63, interior: 0xf06292 },
        { base: 0xff4081, interior: 0xff6e9f },
        { base: 0xf50057, interior: 0xff4081 },
        { base: 0xd32f2f, interior: 0xe57373 },
        { base: 0xff6f00, interior: 0xff8f00 }
    ];
    
    const posiciones = [
        [-3, 1], [-3.5, -1], [3, 1], [3.5, -1],
        [-2.5, 2.5], [2.5, 2.5], [-4, -0.5], [4, -0.5]
    ];
    
    posiciones.forEach((pos, index) => {
        const colorFlor = coloresFlores[index % coloresFlores.length];
        const tulipan = crearTulipanRealista(pos[0], pos[1], colorFlor);
        tulipanes.push(tulipan);
    });
}

// ============================================
// CREAR TULIPÁN REALISTA
// ============================================
function crearTulipanRealista(x, z, colores) {
    const tulipanGrupo = new THREE.Group();
    
    const geoTallo = new THREE.CylinderGeometry(0.04, 0.05, 2.5, 32);
    const matTallo = new THREE.MeshStandardMaterial({ 
        color: 0x2e7d32,
        roughness: 0.7,
        metalness: 0.0,
        flatShading: false,
        emissive: 0x001100,
        emissiveIntensity: 0.02
    });
    const tallo = new THREE.Mesh(geoTallo, matTallo);
    tallo.position.y = 1.25;
    tallo.castShadow = true;
    tallo.receiveShadow = true;
    tulipanGrupo.add(tallo);
    
    const geoHoja = new THREE.BoxGeometry(0.25, 1.2, 0.02, 1, 12, 1);
    const matHoja = new THREE.MeshStandardMaterial({ 
        color: 0x43a047,
        roughness: 0.4,
        metalness: 0.0,
        side: THREE.DoubleSide,
        flatShading: false,
        emissive: 0x002200,
        emissiveIntensity: 0.08
    });
    
    const hoja1 = new THREE.Mesh(geoHoja, matHoja);
    hoja1.position.set(-0.15, 0.9, 0);
    hoja1.rotation.set(0, 0.3, -0.4);
    
    const posHoja1 = hoja1.geometry.attributes.position;
    for (let i = 0; i < posHoja1.count; i++) {
        const y = posHoja1.getY(i);
        const curva = Math.pow(y / 0.6, 2) * 0.1;
        posHoja1.setX(i, posHoja1.getX(i) + curva);
    }
    hoja1.geometry.computeVertexNormals();
    hoja1.castShadow = true;
    hoja1.receiveShadow = true;
    tulipanGrupo.add(hoja1);
    
    const hoja2 = new THREE.Mesh(geoHoja.clone(), matHoja);
    hoja2.position.set(0.15, 1.1, -0.05);
    hoja2.rotation.set(0, -0.3, 0.4);
    
    const posHoja2 = hoja2.geometry.attributes.position;
    for (let i = 0; i < posHoja2.count; i++) {
        const y = posHoja2.getY(i);
        const curva = Math.pow(y / 0.6, 2) * 0.1;
        posHoja2.setX(i, posHoja2.getX(i) - curva);
    }
    hoja2.geometry.computeVertexNormals();
    hoja2.castShadow = true;
    hoja2.receiveShadow = true;
    tulipanGrupo.add(hoja2);
    
    const petalosGrupo = new THREE.Group();
    
    const matPetaloExterior = new THREE.MeshStandardMaterial({
        color: colores.base,
        roughness: 0.3,
        metalness: 0.0,
        side: THREE.DoubleSide,
        flatShading: false,
        emissive: colores.base,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.98
    });
    
    const matPetaloInterior = new THREE.MeshStandardMaterial({
        color: colores.interior,
        roughness: 0.25,
        metalness: 0.0,
        side: THREE.DoubleSide,
        flatShading: false,
        emissive: colores.interior,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.95
    });
    
    for (let i = 0; i < 6; i++) {
        const angulo = (i / 6) * Math.PI * 2;
        const geoPetalo = new THREE.SphereGeometry(0.35, 32, 32, 0, Math.PI);
        const petalo = new THREE.Mesh(geoPetalo, i < 3 ? matPetaloExterior : matPetaloInterior);
        
        const radioBase = 0.25;
        const alturaBase = 2.5;
        
        petalo.position.set(
            Math.cos(angulo) * radioBase,
            alturaBase,
            Math.sin(angulo) * radioBase
        );
        
        petalo.scale.set(0.7, 1.4, 0.5);
        petalo.rotation.x = Math.PI / 2;
        petalo.rotation.y = angulo;
        petalo.rotation.z = -0.3;
        
        petalo.castShadow = true;
        petalo.receiveShadow = true;
        petalosGrupo.add(petalo);
    }
    
    petalosGrupo.position.y = 0;
    tulipanGrupo.add(petalosGrupo);
    
    const geoEstambre = new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8);
    const matEstambre = new THREE.MeshStandardMaterial({ 
        color: 0x8b7355,
        roughness: 0.5
    });
    
    for (let i = 0; i < 6; i++) {
        const angulo = (i / 6) * Math.PI * 2;
        const estambre = new THREE.Mesh(geoEstambre, matEstambre);
        
        estambre.position.set(
            Math.cos(angulo) * 0.08,
            2.7,
            Math.sin(angulo) * 0.08
        );
        estambre.rotation.z = (Math.random() - 0.5) * 0.2;
        
        const geoAntera = new THREE.SphereGeometry(0.03, 16, 16);
        const matAntera = new THREE.MeshStandardMaterial({ 
            color: 0xffd700,
            roughness: 0.2,
            emissive: 0x443300,
            emissiveIntensity: 0.4
        });
        const antera = new THREE.Mesh(geoAntera, matAntera);
        antera.position.y = 0.2;
        estambre.add(antera);
        
        tulipanGrupo.add(estambre);
    }
    
    const geoPistilo = new THREE.CylinderGeometry(0.025, 0.025, 0.45, 8);
    const matPistilo = new THREE.MeshStandardMaterial({ 
        color: 0x9acd32,
        roughness: 0.4,
        emissive: 0x223300,
        emissiveIntensity: 0.3
    });
    const pistilo = new THREE.Mesh(geoPistilo, matPistilo);
    pistilo.position.y = 2.725;
    tulipanGrupo.add(pistilo);
    
    tulipanGrupo.position.set(x, 0, z);
    tulipanGrupo.rotation.y = Math.random() * Math.PI * 2;
    escena.add(tulipanGrupo);
    
    return tulipanGrupo;
}

// ============================================
// ANIMACIÓN CON CONTROLES 360°
// ============================================
function animar() {
    requestAnimationFrame(animar);
    
    tiempo += 0.01;
    
    controles.update();
    
    if (snoopy) {
        snoopy.position.y = Math.sin(tiempo) * 0.08;
        
        if (snoopy.children.length > 16) {
            const cola = snoopy.children[16];
            if (cola) {
                cola.rotation.z = Math.sin(tiempo * 2) * 0.2;
            }
        }
    }
    
    tulipanes.forEach((tulipan, index) => {
        const fase = tiempo + index * 0.5;
        tulipan.rotation.z = Math.sin(fase) * 0.06;
        if (tulipan.children[0]) {
            tulipan.children[0].rotation.z = Math.sin(fase * 1.5) * 0.03;
        }
    });
    
    renderizador.render(escena, camara);
}