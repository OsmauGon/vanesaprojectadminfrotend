import type { VisitorHuman } from "../types/types";

interface VisitorsTableProps {
    visitors: VisitorHuman[];
}

export const VisitorsTable = ({ visitors }: VisitorsTableProps) => {
    /*
    El componente recibe un array de visitantes y TypeScript conoce la estructura de cada elemento.
    2. Formateamos las fechas
        new Date(date).toLocaleString("es-AR")

    Transformamos una fecha recibida desde PostgreSQL, por ejemplo:
    2026-12-24T15:30:00.000Z
    En una representación legible según la configuración regional argentina.
    Utilizamos table-responsive
    Esta clase de Bootstrap permite desplazar horizontalmente la tabla cuando no entra en pantallas pequeñas.
    */
    const formatDate = (date: string) => {
        return new Date(date).toLocaleString("es-AR");
    };

    return (
        <div className="card shadow-sm mt-4">

            <div className="card-body">

                <h4 className="card-title mb-4">
                    Registro de visitantes
                </h4>

                <div className="table-responsive">

                    <table className="table table-striped table-hover align-middle">

                        <thead>
                            <tr>
                                <th>Visitante</th>
                                <th>Primera visita</th>
                                <th>Última visita</th>
                                <th>Idioma</th>
                                <th>Zona horaria</th>
                            </tr>
                        </thead>

                        <tbody>
                            {visitors.map((visitor) => (
                                <tr key={visitor.id}>

                                    <td title={visitor.visitorId}>
                                        {visitor.visitorId.slice(0, 5)}...
                                    </td>

                                    <td>
                                        {formatDate(visitor.firstSeen)}
                                    </td>

                                    <td>
                                        {formatDate(visitor.lastSeen)}
                                    </td>

                                    <td>
                                        {visitor.language ?? "No disponible"}
                                    </td>

                                    <td>
                                        {visitor.timezone ?? "No disponible"}
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>

                {visitors.length === 0 && (
                    <p className="text-muted text-center">
                        No hay visitantes registrados.
                    </p>
                )}

            </div>
        </div>
    );
};