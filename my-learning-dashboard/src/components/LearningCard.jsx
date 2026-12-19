
// function LearningCard() {
//   return (
//     <div className="learning-card">
//       <h3>React</h3>
//       <p>Learning frontend development with React.</p>
//       <button>Start Learning</button>
//     </div>
//   );
// }

// export default LearningCard;


// function LearningCard(props) {
//   return (
//     <div className="learning-card">
//       <h3>{props.title}</h3>
//       <p>{props.description}</p><br />
//       <button>{props.buttonText}</button>
//     </div>
//   );
// }

// export default LearningCard;

//Destructioning props

function LearningCard({ title, description, buttonText }) {
  return (
    <div className="learning-card">
      <h3>{title}</h3>
      <p>{description}</p><br />
      <button>{buttonText}</button>
    </div>
  );
}

export default LearningCard;
