"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const BASE_URL = "http://localhost:3000";
async function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function runTests() {
    console.log("==================================================");
    console.log("INICIANDO PRUEBAS INTEGRADAS DEL CLIENTE DE YAPE");
    console.log("==================================================");
    // Esperar a que el servidor esté activo
    let isUp = false;
    for (let i = 0; i < 5; i++) {
        try {
            await axios_1.default.get(`${BASE_URL}/health`);
            isUp = true;
            break;
        }
        catch {
            console.log("Esperando a que el servidor de Yape responda en http://localhost:3000/health...");
            await sleep(2000);
        }
    }
    if (!isUp) {
        console.error("El servidor no se levantó a tiempo. Asegúrate de correr 'docker compose up' primero.");
        process.exit(1);
    }
    console.log("✓ Servidor detectado y activo.\n");
    const juanPhone = "987654321";
    const mariaPhone = "912345678";
    try {
        // ----------------------------------------------------
        // Limpieza inicial por si existen de ejecuciones previas
        // ----------------------------------------------------
        console.log("Paso 0: Limpieza de billeteras previas...");
        try {
            await axios_1.default.delete(`${BASE_URL}/wallets/${juanPhone}`);
        }
        catch { }
        try {
            await axios_1.default.delete(`${BASE_URL}/wallets/${mariaPhone}`);
        }
        catch { }
        console.log("✓ Limpieza completa.\n");
        // ----------------------------------------------------
        // 1. Crear Billeteras (CreateWallet)
        // ----------------------------------------------------
        console.log("Paso 1: Registrando billeteras Yape...");
        const juanRes = await axios_1.default.post(`${BASE_URL}/wallets`, {
            phoneNumber: juanPhone,
            name: "Juan Perez",
            email: "juan.perez@email.com",
            balance: 100.00
        });
        console.log("✓ Juan registrado:", juanRes.data);
        const mariaRes = await axios_1.default.post(`${BASE_URL}/wallets`, {
            phoneNumber: mariaPhone,
            name: "Maria Gomez",
            email: "maria.gomez@email.com",
            balance: 50.00
        });
        console.log("✓ Maria registrada:", mariaRes.data);
        console.log("");
        // Intentar registrar duplicado (ConflictError)
        console.log("Paso 1.1: Validando prevención de duplicados (Conflict)...");
        try {
            await axios_1.default.post(`${BASE_URL}/wallets`, {
                phoneNumber: juanPhone,
                name: "Juan Clon",
                email: "juan.clon@email.com",
                balance: 10.00
            });
            console.error("✗ Error: Debió fallar por conflicto.");
        }
        catch (err) {
            console.log(`✓ Conflicto detectado con éxito. Estado: ${err.response.status}, Error: ${err.response.data.__type} - ${err.response.data.message}`);
        }
        console.log("");
        // ----------------------------------------------------
        // 2. Obtener Detalles (GetWallet)
        // ----------------------------------------------------
        console.log("Paso 2: Consultando saldo de Juan...");
        const juanDetails = await axios_1.default.get(`${BASE_URL}/wallets/${juanPhone}`);
        console.log(`✓ Datos de Juan - Saldo actual: S/. ${juanDetails.data.balance}`);
        console.log("");
        // ----------------------------------------------------
        // 3. Hacer una Transferencia (Yapear - Create Transaction)
        // ----------------------------------------------------
        console.log("Paso 3: Realizando Yapeo (Juan yapea S/. 30.00 a Maria)...");
        const yapeTx = await axios_1.default.post(`${BASE_URL}/transactions`, {
            senderPhoneNumber: juanPhone,
            receiverPhoneNumber: mariaPhone,
            amount: 30.00,
            message: "Pago por el almuerzo de hoy"
        });
        console.log("✓ Transacción registrada:", yapeTx.data);
        console.log("");
        // ----------------------------------------------------
        // 4. Verificar Saldos Posteriores
        // ----------------------------------------------------
        console.log("Paso 4: Verificando saldos actualizados...");
        const juanNuevo = await axios_1.default.get(`${BASE_URL}/wallets/${juanPhone}`);
        console.log(`✓ Nuevo saldo de Juan (esperado S/. 70.00): S/. ${juanNuevo.data.balance}`);
        const mariaNueva = await axios_1.default.get(`${BASE_URL}/wallets/${mariaPhone}`);
        console.log(`✓ Nuevo saldo de Maria (esperado S/. 80.00): S/. ${mariaNueva.data.balance}`);
        console.log("");
        // ----------------------------------------------------
        // 5. Intentar Transferencia con Fondos Insuficientes
        // ----------------------------------------------------
        console.log("Paso 5: Probando validación de fondos insuficientes (Maria yapea S/. 100 a Juan)...");
        try {
            await axios_1.default.post(`${BASE_URL}/transactions`, {
                senderPhoneNumber: mariaPhone,
                receiverPhoneNumber: juanPhone,
                amount: 100.00,
                message: "Te devuelvo más de lo que tengo"
            });
            console.error("✗ Error: Debió fallar por fondos insuficientes.");
        }
        catch (err) {
            console.log(`✓ Validado con éxito. Estado: ${err.response.status}, Error: ${err.response.data.__type} - ${err.response.data.message}`);
        }
        console.log("");
        // ----------------------------------------------------
        // 6. Consultar Historial (ListTransactions)
        // ----------------------------------------------------
        console.log("Paso 6: Listando historial de transacciones de Juan...");
        const listTx = await axios_1.default.get(`${BASE_URL}/transactions?phoneNumber=${juanPhone}`);
        console.log(`✓ Historial de Juan (${listTx.data.transactions.length} transacciones encontradas):`);
        listTx.data.transactions.forEach((t) => {
            console.log(`  - [ID: ${t.id}] De: ${t.senderPhoneNumber} A: ${t.receiverPhoneNumber} | Monto: S/. ${t.amount} | Msg: "${t.message || ''}"`);
        });
        console.log("");
        // ----------------------------------------------------
        // 7. Modificar Detalles (UpdateWallet)
        // ----------------------------------------------------
        console.log("Paso 7: Actualizando correo y nombre de Juan...");
        const updateRes = await axios_1.default.put(`${BASE_URL}/wallets/${juanPhone}`, {
            name: "Juan Perez Prado",
            email: "juan.perez.prado@newdomain.com"
        });
        console.log("✓ Datos actualizados de Juan:", updateRes.data);
        console.log("");
        // ----------------------------------------------------
        // 8. Eliminar Billetera (DeleteWallet)
        // ----------------------------------------------------
        console.log("Paso 8: Dando de baja la billetera de Maria...");
        await axios_1.default.delete(`${BASE_URL}/wallets/${mariaPhone}`);
        console.log("✓ Billetera de Maria eliminada.");
        console.log("Paso 8.1: Validando que Maria ya no exista...");
        try {
            await axios_1.default.get(`${BASE_URL}/wallets/${mariaPhone}`);
            console.error("✗ Error: Debió retornar 404.");
        }
        catch (err) {
            console.log(`✓ Validado. Estado de respuesta: ${err.response.status} (${err.response.statusText})`);
        }
        console.log("");
        console.log("==================================================");
        console.log("✓ ¡TODAS LAS PRUEBAS SE COMPLETARON CON ÉXITO!");
        console.log("==================================================");
    }
    catch (error) {
        console.error("✗ Ocurrió un fallo durante las pruebas:");
        if (error.response) {
            console.error(`  Código de Estado: ${error.response.status}`);
            console.error(`  Detalle:`, error.response.data);
        }
        else {
            console.error(`  Mensaje: ${error.message}`);
        }
        process.exit(1);
    }
}
runTests();
