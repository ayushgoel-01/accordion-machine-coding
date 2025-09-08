import { useState } from 'react';
import Item from './Item';
import { AccordionData } from './AccordionData';

function Accordion(){
    const [showIdx,setShowIdx] = useState(null);

    return (
        <div className="accordion">
            {AccordionData.map((obj,index) => {
                return <Item 
                        key={index}
                        obj={obj} 
                        show={showIdx === index} 
                        setShowIdx={() => setShowIdx(showIdx === index ? null : index)}/>
            })}
        </div>
    )
}

export default Accordion;