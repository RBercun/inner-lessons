/* ============================================================================
   INNER LESSONS — EVENT SCHEDULE
   ----------------------------------------------------------------------------
   This is the ONE file you edit to run the website.

   • To announce a workshop:   add an entry to the `events` list below.
   • When a workshop is over:   you can leave it — anything dated before TODAY
                                is hidden automatically. (Delete old ones any
                                time to keep the file tidy.)
   • When NO future dates remain: the home page automatically switches to the
                                  waiting-list form. You don't have to do a
                                  thing.

   You do NOT need to touch index.html.
   ============================================================================ */

window.INNER_LESSONS = {

  /* --------------------------------------------------------------------------
     WAITING-LIST FORM
     Shown when there are no upcoming dates, and offered as a gentle secondary
     option even when workshops ARE scheduled. Paste the Google Form link here.
     -------------------------------------------------------------------------- */
  waitlistFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfODvUPkmNOCkRuJgDh_IQmsu_xBnwjwzIKN5OBLH2njQsvA/viewform",

  /* --------------------------------------------------------------------------
     UPCOMING WORKSHOPS
     Add a workshop by copying the commented example into the list. Order does
     not matter — the page sorts by date for you.

     Each workshop:
       title:       Name shown on the card.
       date:        "YYYY-MM-DD"  (the day of the workshop, in local time).
       startTime:   e.g. "9:00am"          (optional)
       endTime:     e.g. "12:00pm"         (optional)
       location:    e.g. "Online (Zoom)"   (optional — omit if not set yet)
       registerUrl: Google Form link for THAT workshop's registration.
       note:        Small line under the title, e.g. "Limited to 12 spots"
                    (optional).

     EXAMPLE — copy this block, uncomment it, and fill it in:

       {
         title:       "Healing Your Inner Child",
         date:        "2026-09-12",
         startTime:   "9:00am",
         endTime:     "12:00pm",
         location:    "Online (Zoom)",
         registerUrl: "https://docs.google.com/forms/d/e/REPLACE_ME/viewform",
         note:        "A gentle morning workshop",
       },
     -------------------------------------------------------------------------- */
  events: [
    // No workshops scheduled right now — the home page shows the waiting list.
    // Add your first date above this line using the example as a guide.
  ],

};
