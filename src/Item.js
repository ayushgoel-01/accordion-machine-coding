function Item({ obj, show, setShowIdx }) {
  return (
    <div className="item">
      <div className="question" onClick={setShowIdx}>
        {obj.question}
        <span className="icon">{show ? '−' : '+'}</span>
      </div>
      <div className={`answer${show ? '' : ' closed'}`}>
        {show && obj.answer}
      </div>
    </div>
  );
}
export default Item;