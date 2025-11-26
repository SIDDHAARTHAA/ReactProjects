import { useState } from "react"
import data from "./data";
import './style.css'

export default function Accordion() {

    const [selected, setSelected] = useState(null);
    const [enableMS, setEnableMS] = useState(false);
    const [multiSel, setMultiSel] = useState([]);

    function handleSingleSelection(currId) {
        setSelected(currId === selected ? null : currId);
    }

    function handleMulSel(currId) {
        let cpyMultiSel = [...multiSel];
        const findIndexOfCurrentId = cpyMultiSel.indexOf(currId);

        if (findIndexOfCurrentId === -1) cpyMultiSel.push(currId);
        else cpyMultiSel.splice(findIndexOfCurrentId, 1);

        setMultiSel(cpyMultiSel);
    }

    function handleToggleButton() {
        setEnableMS(!enableMS);
        setMultiSel([]);
    }
    
    return (
        <div className="wrapper">
            <button onClick={handleToggleButton}>
                {
                    enableMS ? "Disable Multi Select" : "Enable Multi Select"
                }
            </button>
            <div className="accordian">
                {
                    data && data.length > 0 ?
                        data.map((dataItem, idx) =>
                            <div key={idx} className="item">
                                <div
                                    onClick={enableMS ?
                                        () => handleMulSel(dataItem.id) :
                                        () => handleSingleSelection(dataItem.id)}
                                    className="title"
                                >
                                    <h3>{dataItem.question}</h3>
                                    <span>+</span>
                                </div>
                                {
                                    enableMS
                                        ? multiSel.indexOf(dataItem.id) !== -1 && (
                                            <div className="content">
                                                {dataItem.answer}
                                            </div>
                                        )
                                        : selected === dataItem.id && (
                                            <div className="content">
                                                {dataItem.answer}
                                            </div>
                                        )
                                }
                            </div>
                        )
                        : <div>No data</div>
                }
            </div>
        </div>
    )
}