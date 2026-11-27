export default function Story() {
  return (
    <section className="story">
      <img src={import.meta.env.BASE_URL + 'bilder/port.svg'} alt="En röd kinesisk port i bergen" width="150" />
      <div>
        <h2>Sagan om Huarong</h2>
        <p>För nästan 2000 år sedan förlorade den mäktige ledaren Cao Cao ett stort slag i Kina. Han flydde längs en smal väg som hette Huarong. Där väntade generalen Guan Yu med sina soldater!</p>
        <p>Men Guan Yu mindes att Cao Cao en gång hade varit snäll mot honom. Han öppnade vägen och släppte igenom honom.</p>
        <p>I det kinesiska pusslet Huarong Dao står brickorna som soldater i vägen, och du ska hitta vägen igenom. Nummerpusslet du spelar här är en modern variant som barn i Kina tränar på i skolan – vissa löser det på under sex sekunder!</p>
      </div>
    </section>
  );
}
