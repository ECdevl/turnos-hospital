import { useEffect } from "react";

function User({patients}){
    const th = "text-2xl border border-slate-400 ps-10 bg-black text-white";
    const td= "text-xl";
    
    return(
        <div>
            <table className="text-center table-auto border-collapse border border-slate-400 m-auto mt-10 w-3/4 ">
                <thead>
                <tr>
                    <th className={th}>ID</th>
                    <th className={th}>Paciente</th>
                    <th className={th}>Nª Turno</th>
                    <th className={th}>Area</th>
                </tr>
                </thead>
                <tbody>
                {patients.map((item)=>
                    <tr key={item.id}>
                        <td className={td}>{item.id}</td>
                        <td className={td}>{item.paciente}</td>
                        <td className={td}>{item.turno}</td>
                        <td className={td}>{item.area}</td>
                    </tr>
                )}
                </tbody>

            </table>
        </div>
    );
            
}

export default User;