import {ChatGoogle} from '@langchain/google/node'
import {ChatPromptTemplate} from '@langchain/core/prompts'
import {RecommendationSchema} from '../schemas/movie.schema.js'

const model = new ChatGoogle({
    model : 'gemini-3.5-flash-lite',
    temperature : 0.3
})

const promptTemplate = ChatPromptTemplate.fromMessages([
    [
        //system message -> who the ai is and how it should behave
        // sent on every request before user message
        //sets personality and rules for the system 
        "system",
        `   You are a movie recommendation expert. 
            Return a high-quality recommendation based on : 
            -user's request
            -genre
            -mood
            -count
            Every movie recommendation feel intentional.
            Do not recommend only the most obvious titles every time.
        `
    ] ,
    [
        //human message -> the user input with variables
        'human',
        `   User request : {userPrompt}
            Preferences : 
            -Genre : {genre}
            -Mood : {mood}
            -Number of movies to be recommended : {count}
        `
    ]
]);

// zod + structured output

const structuredModel = model.withStructuredOutput(RecommendationSchema);

export async function getStructuredRecommendations(input : {
    userPrompt : string ,
    genre : string ,
    mood : string , 
    count : number
}) {
    const chain = promptTemplate.pipe(structuredModel);

    const result = await chain.invoke({
        userPrompt : input.userPrompt,
        genre : input.genre,
        mood : input.mood,
        count : input.count,
    });

    console.log(result);
    return result;
}