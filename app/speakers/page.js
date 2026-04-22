export default function Speakers() {

  const speakers = [
    {name:"Dr John Smith", topic:"AI Future"},
    {name:"Sarah Lee", topic:"Cloud Computing"},
    {name:"Michael Brown", topic:"Cyber Security"}
  ]

  return (
    <div style={{padding:"40px"}}>
      <h1>Speakers</h1>

      {speakers.map((sp,i)=>(
        <div key={i} style={{marginBottom:"20px"}}>
          <h3>{sp.name}</h3>
          <p>{sp.topic}</p>
        </div>
      ))}

    </div>
  )
}