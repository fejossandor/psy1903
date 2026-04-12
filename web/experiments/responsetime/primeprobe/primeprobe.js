let jsPsych = initJsPsych()

let timeline = []

let conditionsColor = ['blue', 'red', 'green', 'purple']

let conditionsText = ['blue', 'red', 'green', 'purple']

let testTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `
    <span class='category1'> <strong>blue<strong></span>
    <span class='category2'> <strong>red<strong></span>`,
    choices: ['NO KEYS']
}

timeline.push(testTrial)

jsPsych.run(timeline)

/*Dynamic color changes could be implemented --> given that in a test run
there is no need to add constraints just yet

- A dynamic welcome screen could also be included --> one that shows examples
of the task at hand */