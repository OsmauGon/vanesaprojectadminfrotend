
import { useFetch } from "../hooks/useFetch";
import type { Visits } from "../types/types";
import { visitEndpoint } from "../endpoints";
import { VisitorsTable } from "../components/VisitorTable";
import { VisitsTable } from "../components/VisitsTable";

/*
Mi propuesta para VisitsPage:
Te propongo dividir la página en tres secciones.
1. Tarjetas de estadísticas
En la parte superior mostraríamos tres indicadores:
Visitas totales: cantidad de registros almacenados en visits.
Visitantes únicos: cantidad de visitantes registrados en visitors.
Visitas por visitante: promedio de visitas realizadas por cada visitante registrado.

Estas tarjetas permitirían al administrador conocer rápidamente la actividad de su página.

2. Gráfico de actividad
Debajo de las tarjetas podríamos incorporar un gráfico de visitas.
Mi recomendación sería un gráfico de barras que muestre:
Cantidad de visitas por día.
Evolución durante los últimos 7 o 30 días.
Posibilidad de seleccionar un período.

Esto dependerá de los campos de fecha que tengamos disponibles en los registros.

3. Tabla de visitantes

Finalmente, una tabla que permita consultar información más detallada.

Visitante	Primera visita	Última visita	Total de visitas
Visitante 001	20/12/2026	26/12/2026	8
Visitante 002	22/12/2026	25/12/2026	3
Visitante 003	24/12/2026	24/12/2026	1

Los valores son ficticios y sirven únicamente para ilustrar el diseño.

Podríamos incorporar posteriormente paginación y filtros.

🛠️ ¿Cómo lo desarrollamos?

Mi recomendación es trabajar por etapas, como solemos hacer.
Primero debemos conocer la estructura real de los datos que devuelve tu API.
Para eso, compartime:
Las interfaces de TypeScript que representan Visit y Visitor, si ya las creaste.
El hook que desarrollaste para realizar la solicitud GET.
El componente VisitsPage, aunque actualmente esté vacío.

Con esos tres elementos podremos diseñar una interfaz adaptada a tu implementación actual, utilizando React, TypeScript y Bootstrap, sin introducir dependencias innecesarias.

Empezaremos por las tarjetas de estadísticas, verificaremos que funcionen correctamente y después avanzaremos con el resto.
*/

type Props = {
    auth: boolean
}
const VisitsPage = ({auth}: Props) => {
    const {data, loading, error} = useFetch<Visits>(visitEndpoint)




    const totalVisits = data?.visits.length ?? 0;
    const totalVisitors = data?.visitors.length ?? 0;
    const averageVisits = totalVisitors > 0
                            ? (totalVisits / totalVisitors).toFixed(2)
                            : "0.00";
    /*
    ¿Qué hace cada cálculo?
    totalVisits: cuenta todos los registros de visitas.
    totalVisitors: cuenta todos los visitantes registrados.
    averageVisits: divide las visitas totales entre los visitantes registrados.

    Utilizamos ?? 0 porque inicialmente data es null, hasta que finaliza la solicitud.

    Además, evitamos dividir entre cero cuando todavía no existen visitantes.
    */
    /*return (
        auth && <div className="container">
            <h2>Gestion de Visitas</h2>
            <div className="plus-button-container">
                <button disabled={loading} className="btn btn-success" onClick={()=>setReload}>Cargar get de visitas</button>
                <button className="btn btn-success" onClick={postSimulation}>Cargar post de visitas</button>
            </div>
            {loading && <p>Cargando...</p>}
            {error && <p>Error: {error}</p>}
            {data?.visits.length != 0 && data?.visits.map(item=> (<div key={item.id}>{JSON.stringify(item)}</div>))}
            {data?.visitors.length != 0 && data?.visitors.map(item=> (<div key={item.id}>{JSON.stringify(item)}</div>))}
        </div>
    )*/
    return (
    auth && (
        <div className="container py-4">
            <h2 className="mb-4">Gestión de Visitas</h2>
            {loading && <p>Cargando estadísticas...</p>}
            {error && (
                <div className="alert alert-danger">
                    Error: {error}
                </div>
            )}
            {!loading && !error && data && (
                <>
                <div className="row g-4">
                    {/* Total de visitas */}
                    <div className="col-12 col-md-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title text-muted">
                                    Visitas totales
                                </h5>

                                <h2 className="fw-bold">
                                    {totalVisits}
                                </h2>
                            </div>
                        </div>
                    </div>
                    {/* Total de visitantes */}
                    <div className="col-12 col-md-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title text-muted">
                                    Visitantes únicos
                                </h5>
                                <h2 className="fw-bold">
                                    {totalVisitors}
                                </h2>
                            </div>
                        </div>
                    </div>
                    {/* Promedio de visitas */}
                    <div className="col-12 col-md-4">
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title text-muted">
                                    Visitas por visitante
                                </h5>
                                <h2 className="fw-bold">
                                    {averageVisits}
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    Promedio de visitas es un numero que significa que cada visitante realizó un promedio de 4 visitas.
                    No significa que todos hayan realizado exactamente 4 visitas. Algunos realizaron más y otros menos.
                    
                </div>
                <VisitorsTable visitors={data.visitors} />
                <VisitsTable visits={data.visits} />
                </>
            )}
        </div>
    )
);
}

export default VisitsPage