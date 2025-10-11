import React, { useState, useEffect, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { formatDate } from "@fullcalendar/core";
import "./calendar.css"; // اختياري للستايل، ممكن تستخدم CDN أو CSS جاهز
import { Box } from "@mui/material";

export default function Calendar() {
    const calendarRef = useRef(null);

    const [weekendsVisible, setWeekendsVisible] = useState(true);
    const [currentEvents, setCurrentEvents] = useState(() => {
        const saved = localStorage.getItem("events");
        return saved ? JSON.parse(saved) : [];
    });

    // حفظ الأحداث في localStorage عند كل تحديث
    useEffect(() => {
        localStorage.setItem("events", JSON.stringify(currentEvents));
    }, [currentEvents]);

    const handleWeekendsToggle = () => setWeekendsVisible(!weekendsVisible);

    // إضافة حدث جديد
    const handleDateSelect = (selectInfo) => {
        const title = prompt("Enter event title:");
        const calendarApi = selectInfo.view.calendar;
        calendarApi.unselect();

        if (title) {
            const newEvent = {
                id: String(Date.now()),
                title,
                start: selectInfo.startStr,
                end: selectInfo.endStr,
                allDay: selectInfo.allDay,
            };

            setCurrentEvents((prev) => [...prev, newEvent]);
            calendarApi.addEvent(newEvent);
        }
    };

    // حذف حدث
    const handleEventClick = (clickInfo) => {
        if (window.confirm(`Delete event '${clickInfo.event.title}'?`)) {
            clickInfo.event.remove();
            setCurrentEvents((prev) =>
                prev.filter((e) => e.id !== clickInfo.event.id)
            );
        }
    };

    // تعديل حدث بعد drag & drop أو resize
    const handleEventUpdate = (updatedEvent) => {
        setCurrentEvents((prev) =>
            prev.map((e) =>
                e.id === updatedEvent.id
                    ? {
                        ...e,
                        start: updatedEvent.startStr,
                        end: updatedEvent.endStr,
                        allDay: updatedEvent.allDay,
                    }
                    : e
            )
        );
    };

    return (
        <Box
            sx={{
                display: "flex",
                gap: "1rem",
                padding: "1rem",
                flexDirection:{xs:'column' , md:'row'}
            }}
        >
            <Sidebar
                weekendsVisible={weekendsVisible}
                handleWeekendsToggle={handleWeekendsToggle}
                currentEvents={currentEvents}
            />
            <div style={{ flexGrow: 1 }}>
                <FullCalendar
                    ref={calendarRef}
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    headerToolbar={{
                        left: "prev,next today",
                        center: "title",
                        right: "dayGridMonth,timeGridWeek,timeGridDay",
                        
                    }}
                    initialView="dayGridMonth"
                    editable={true}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={true}
                    weekends={weekendsVisible}
                    events={currentEvents}
                    select={handleDateSelect}
                    eventClick={handleEventClick}
                    eventDrop={(info) => handleEventUpdate(info.event)}
                    eventResize={(info) => handleEventUpdate(info.event)}
                    longPressDelay={100} // لتسهيل اللمس على الموبايل
                />
            </div>
        </Box>
    );
}

function Sidebar({ weekendsVisible, handleWeekendsToggle, currentEvents }) {
    return (
        <div
            style={{
                width: "250px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "1rem",
                height: "fit-content",
            }}
        >
            <div style={{ marginBottom: "1rem" }}>
                <label>
                    <input
                        type="checkbox"
                        checked={weekendsVisible}
                        onChange={handleWeekendsToggle}
                    />{" "}
                    Toggle Weekends
                </label>
            </div>
            <div>
                <h3>All Events ({currentEvents.length})</h3>
                <ul>
                    {currentEvents.map((event) => (
                        <li key={event.id}>
                            <b>
                                {formatDate(event.start, {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                })}
                            </b>
                            : {event.title}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
