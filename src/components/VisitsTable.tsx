import type { VisitObject } from "../types/types";

interface VisitsTableProps {
    visits: VisitObject[];
}

export const VisitsTable = ({ visits }: VisitsTableProps) => {

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString("es-AR");
    };

    return (
        <div className="card shadow-sm mt-4">
            <div className="card-body">

                <h4 className="card-title mb-4">
                    Registro de visitas
                </h4>

                <div className="table-responsive">
                    <table className="table table-striped table-hover align-middle">

                        <thead>
                            <tr>
                                <th>Visitante</th>
                                <th>Página visitada</th>
                                <th>Fecha y hora</th>
                                <th>Resolución</th>
                            </tr>
                        </thead>

                        <tbody>
                            {visits.map((visit) => (
                                <tr key={visit.id}>

                                    <td title={visit.visitorId}>
                                        {visit.visitorId.slice(0, 5)}...
                                    </td>

                                    <td>{visit.page.length == 1 ? "/inicio" : visit.page}</td>

                                    <td>
                                        {formatDate(visit.createdAt)}
                                    </td>

                                    <td>
                                        {visit.screenWidth} × {visit.screenHeight}
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

                {visits.length === 0 && (
                    <p className="text-muted text-center">
                        No hay visitas registradas.
                    </p>
                )}

            </div>
        </div>
    );
};