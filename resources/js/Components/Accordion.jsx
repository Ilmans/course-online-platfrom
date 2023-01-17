import React from 'react'

function Accordion() {
  return (
    <>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">

        </div>
      </div>
    </>
  )
}

// item
Accordion.Item = function AccordionItem({children, ...restProps}) {
  return <div className="accordion-item" {...restProps}>{children}</div>
}

export default Accordion