import { Luke } from "./ILukeEgenskaper";
import type { ILukeEgenskaper } from "./ILukeEgenskaper";

import Luke01 from "./Luke01";
import Luke02 from "./Luke02";
import Luke03 from "./Luke03";
import Luke04 from "./Luke04";
import Luke05 from "./Luke05";
import Luke06 from "./Luke06";
import Luke07 from "./Luke07";
import Luke08 from "./Luke08";
import Luke09 from "./Luke09";
import Luke10 from "./Luke10";
import Luke11 from "./Luke10";
import Luke12 from "./Luke10";
import Luke13 from "./Luke10";
import Luke14 from "./Luke10";
import Luke15 from "./Luke10";
import Luke16 from "./Luke10";
import Luke17 from "./Luke10";
import Luke18 from "./Luke10";
import Luke19 from "./Luke10";
import Luke20 from "./Luke10";
import Luke21 from "./Luke10";
import Luke22 from "./Luke10";
import Luke23 from "./Luke10";
import Luke24 from "./Luke10";


const luker: Array<ILukeEgenskaper> = [
  { dag: 11, innhold: <Luke11/>, kategori: "medium" },
  { dag: 1, innhold: <Luke01/>, kategori: "stor" },     
  { dag: 23, innhold: <Luke23/>, kategori: "liten" },
  { dag: 12, innhold: <Luke12/>, kategori: "lucia" },
  { dag: 19, innhold: <Luke19/>, kategori: "medium" },
  { dag: 22, innhold: <Luke22/>, kategori: "stor" },
  { dag: 6,  innhold: <Luke06/>, kategori: "liten" },
  { dag: 9,  innhold: <Luke09/>, kategori: "medium" },
  { dag: 16, innhold: <Luke16/>, kategori: "stor" },
  { dag: 3,  innhold: <Luke03/>, kategori: "liten" },
  { dag: 20, innhold: <Luke20/>, kategori: "liten" },
  { dag: 5,  innhold: <Luke05/>, kategori: "medium" },
  { dag: 14, innhold: <Luke14/>, kategori: "stor" },
  { dag: 18, innhold: <Luke18/>, kategori: "stor" },
  { dag: 8,  innhold: <Luke08/>, kategori: "stor" },
  { dag: 21, innhold: <Luke21/>, kategori: "medium" },
  { dag: 17, innhold: <Luke17/>, kategori: "liten" },
  { dag: 10, innhold: <Luke10/>, kategori: "liten" },    
  { dag: 2,  innhold: <Luke02/>, kategori: "medium" },
  { dag: 7,  innhold: <Luke07/>, kategori: "liten" },    
  { dag: 15,  innhold: <Luke15/>, kategori: "stor" },
  { dag: 4,  innhold: <Luke04/>, kategori: "stor" },
  { dag: 13, innhold: <Luke13/>, kategori: "liten" },
  { dag: 24, innhold: <Luke24/>, kategori: "julaften" },
];



export default function Kalender(){
  return(
    <div className = "grid grid-flow-dense grid-cols-4 md:grid-cols-6 auto-rows-[5rem] gap-2">
      {luker.map((luke) => (
        <Luke
          key={luke.dag}
          dag={luke.dag}
          innhold={luke.innhold}
          kategori={luke.kategori}
        />
      ))}
    </div>
  );
}
