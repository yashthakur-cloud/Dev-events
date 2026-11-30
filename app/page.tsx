import EventCard from "@/components/EventCard"
import { upcomingDevEvents } from "@/lib/devEvents";
import Explorebtn from "@/components/Explorebtn"


const page = () => {
  return (
    <section>
      <h1 className="text-center ">A Hub For Every Dev <br />Event You Can't Miss</h1>
      <p className="text-center mt-5">Hackathons, meetups, and more</p>
      <Explorebtn  />
      <div id="events" className=" space-y-7 mt-20">
        <h3>Upcoming Events</h3>
        <ul className="events">
          {upcomingDevEvents.map((event) => (
            <li key={event.slug}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>

      </div>
    </section>
    

  )
}

export default page
