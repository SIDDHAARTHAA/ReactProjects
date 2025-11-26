import { useState } from "react";
import data from "./data";
import './style.css'

export default function Accordion() {
    const [sel, setSel] = useState(null);
    const [enableMulSel, setEnableMS] = useState(false);
    const [mulSel, setMulSel] = useState([]);

    function handleSelect(currId) {
        if (enableMulSel) {
            let cpyMulSel = [...mulSel];
            const findIndexOfCurrentId = cpyMulSel.indexOf(currId);

            if (findIndexOfCurrentId === -1) cpyMulSel.push(currId);
            else cpyMulSel.splice(findIndexOfCurrentId, 1);

            setMulSel(cpyMulSel);
        } else {
            setSel(currId === sel ? null : currId);
        }
    }

    function handleToggleButton() {
        setEnableMS(!enableMulSel);
        setMulSel([]);
        setSel(null);
    }
    return (
        <div className="wrapper">
            <button onClick={handleToggleButton}>
                {
                    enableMulSel ? "Disable Multi Select" : "Enable Multi Select"
                }
            </button>
            <div className="accordian">
                {
                    data && data.length > 0 ?
                        data.map((dataItem, idx) =>
                            <div key={idx} className="item">
                                <div onClick={() => handleSelect(dataItem.id)} className="title">
                                    <h3>{dataItem.question}</h3>
                                    <span>+</span>
                                </div>
                                {
                                    sel === dataItem.id ||
                                        mulSel.indexOf(dataItem.id) !== -1 ? (
                                        <div className="content">
                                            {dataItem.answer}
                                        </div>
                                    ) : null
                                }
                            </div>
                        ) :
                        <div>No data</div>
                }
            </div>
        </div>
    )
}