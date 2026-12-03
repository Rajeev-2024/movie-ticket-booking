import "./ShowTimes.css";
import theatres from "../../data/theatres.json";
import shows from "../../data/shows.json";
import { useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";

const ShowTimes = () => {
    const { movieId, theatreId } = useParams();
    const navigate = useNavigate();

    const DAY = 86400000;
    const [today] = useState(() => new Date());

    const dates = [
        { label: "Today", date: today },
        { label: "Tomorrow", date: new Date(today.getTime() + DAY) },
        { label: "Day After Tomorrow", date: new Date(today.getTime() + 2 * DAY) }
    ];

    const [selectedDate, setSelectedDate] = useState(today);

    const theatre = theatres.find(
        (theatre) => theatre.id === Number(theatreId)
    );

    const theatreShows = shows.find(
        (show) => show.theatreId === Number(theatreId)
    );

    if (!theatre || !theatreShows) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="show-times">

            <h1>{theatre.name}</h1>
            <p>{theatre.location}</p>

            <h2>Select Date</h2>

            <div className="date-list">
                {dates.map((item) => (
                    <button
                        key={item.label}
                        className={
                            selectedDate.toDateString() ===
                                item.date.toDateString()
                                ? "date-selected"
                                : ""
                        }
                        onClick={() => setSelectedDate(item.date)}
                    >
                        <span>{item.label}</span>

                        <small>
                            {item.date.toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short"
                            })}
                        </small>
                    </button>
                ))}
            </div>

            <h2>Select Show Time</h2>

            <div className="time-list">
                {theatreShows.times.map((time) => (
                    <button
                        key={time}
                        onClick={() =>
                            navigate(`/seats/${movieId}/${theatreId}`, {
                                state: {
                                    selectedTime: time,
                                    selectedDate: selectedDate
                                }
                            })
                        }
                    >
                        {time}
                    </button>
                ))}
            </div>

        </div>
    );
};

export default ShowTimes;