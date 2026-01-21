fetch('https://icanhazdadjoke.com/slack')
    .then(data => data.json())
    .then(jokeData => {
        const jokeText = jokeData.attachments[0].text;
        const jokeElement = document.getElementById('jokeElement');

        jokeElement.innerHTML = jokeText;
    })

    // {
    //     "attachments":[{
    //             "fallback":"I am terrified of elevators. I\u2019m going to start taking steps to avoid them.",
    //             "footer":"<https://icanhazdadjoke.com/j/wcxHJBl3gFd|permalink> - <https://icanhazdadjoke.com|icanhazdadjoke.com>",
    //             "text":"I am terrified of elevators. I\u2019m going to start taking steps to avoid them."
    //         }],
    //     "response_type":"in_channel","username":"icanhazdadjoke"
    // }