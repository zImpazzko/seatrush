import {useState, useEffect} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


function EventCard(props) {
    return (
        <article>
            <h2>{props.name}</h2>
            <p>{props.venue}</p>
            <button type="button" onClick={props.onClick}>Обрати концерт</button>
        </article>
    )
}


function App() {
    const [count, setCount] = useState(0)
    const [selectedConcert, setSelectedConcert] = useState(null)
    const [concerts, setConcerts] = useState([])
    const [seatsResult, setSeatsResult] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [catalogError, setCatalogError] = useState(null)

    useEffect(() => {
        fetch("/api/events")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Не вдалося завантажити концерти")
                }

                return response.json()
            })
            .then(data => {
                setConcerts(data)
                setIsLoading(false)
            })
            .catch(() => {
                setCatalogError("Не вдалося завантажити концерти")
                setIsLoading(false)
            })
    }, [])

    const selectedConcertId = selectedConcert === null ? null : selectedConcert.id

    const hasSeatsResult = seatsResult?.eventId === selectedConcertId
    const seats = hasSeatsResult ? seatsResult.seats : []
    const seatsError = hasSeatsResult ? seatsResult.error : null

    useEffect(() => {
        if (selectedConcertId === null) {
            return
        }

        let ignore = false

        fetch(`/api/events/${selectedConcertId}/seats`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Не вдалося завантажити місця")
                }
                return response.json()
            })
            .then(data => {
                if (!ignore) {
                    setSeatsResult({
                        eventId: selectedConcertId,
                        seats: data,
                    })
                }
            })
            .catch(() => {
                if(!ignore){
                    setSeatsResult({
                        eventId: selectedConcertId,
                        seats: [],
                        error: "Не вдалося завантажити місця",
                    })
                }
            })

        return () => {
            ignore = true
        }

    }, [selectedConcertId]);

    const cards = concerts.map(concert => (
        <EventCard
            key={concert.id}
            name={concert.name}
            venue={concert.venue}
            onClick={() => {
                if (concert.id !== selectedConcertId) {
                    setSeatsResult(null)
                    setSelectedConcert(concert)
                }
            }}
        />
    ))

    return (
        <>
            <section id="center">
                <div className="hero">
                    <img src={heroImg} className="base" width="170" height="179" alt=""/>
                    <img src={reactLogo} className="framework" alt="React logo"/>
                    <img src={viteLogo} className="vite" alt="Vite logo"/>
                </div>
                <div>
                    <h1>SeatRush</h1>
                    {
                        isLoading ? <p>Завантажуємо концерти...</p>
                            : catalogError != null ? <p>{catalogError}</p>
                                : cards.length === 0 ? <p>Концертів поки немає</p> : cards
                    }
                    {
                        selectedConcert === null ? null :
                            <section>
                                <h2>{selectedConcert.name}</h2>
                                <p>{selectedConcert.venue}</p>
                                {!hasSeatsResult ? (<p>Завантажуємо місця…</p>)
                                    : seatsError != null ? (<p>{seatsError}</p>)
                                        : seats.length === 0 ? (<p>Місць поки немає</p>)
                                            :
                                    (
                                        <ul>
                                            {seats.map(seat => (
                                                <li key={seat.id}>{seat.label}</li>
                                            ))}
                                        </ul>
                                    )}
                            </section>
                    }
                    <p>
                        Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
                    </p>
                </div>
                <button
                    type="button"
                    className="counter"
                    onClick={() => setCount((count) => count + 1)}
                >
                    Count is {count}
                </button>
            </section>

            <div className="ticks"></div>

            <section id="next-steps">
                <div id="docs">
                    <svg className="icon" role="presentation" aria-hidden="true">
                        <use href="/icons.svg#documentation-icon"></use>
                    </svg>
                    <h2>Documentation</h2>
                    <p>Your questions, answered</p>
                    <ul>
                        <li>
                            <a href="https://vite.dev/" target="_blank">
                                <img className="logo" src={viteLogo} alt=""/>
                                Explore Vite
                            </a>
                        </li>
                        <li>
                            <a href="https://react.dev/" target="_blank">
                                <img className="button-icon" src={reactLogo} alt=""/>
                                Learn more
                            </a>
                        </li>
                    </ul>
                </div>
                <div id="social">
                    <svg className="icon" role="presentation" aria-hidden="true">
                        <use href="/icons.svg#social-icon"></use>
                    </svg>
                    <h2>Connect with us</h2>
                    <p>Join the Vite community</p>
                    <ul>
                        <li>
                            <a href="https://github.com/vitejs/vite" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#github-icon"></use>
                                </svg>
                                GitHub
                            </a>
                        </li>
                        <li>
                            <a href="https://chat.vite.dev/" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#discord-icon"></use>
                                </svg>
                                Discord
                            </a>
                        </li>
                        <li>
                            <a href="https://x.com/vite_js" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#x-icon"></use>
                                </svg>
                                X.com
                            </a>
                        </li>
                        <li>
                            <a href="https://bsky.app/profile/vite.dev" target="_blank">
                                <svg
                                    className="button-icon"
                                    role="presentation"
                                    aria-hidden="true"
                                >
                                    <use href="/icons.svg#bluesky-icon"></use>
                                </svg>
                                Bluesky
                            </a>
                        </li>
                    </ul>
                </div>
            </section>

            <div className="ticks"></div>
            <section id="spacer"></section>
        </>
    )
}

export default App
