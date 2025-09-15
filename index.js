
const parentElement = document.querySelector(".main");
const searchInput=document.querySelector(".input");
const movieRatings=document.querySelector("#rating-select");
const movieGenres=document.querySelector("#genre-select");


let searchValue="";
let filteredArrayofMovies=[];

let ratings=0;
let genreselected="";
const URL = "https://raw.githubusercontent.com/theapache64/top250/master/top250.json";
const getMovies=async (url)=>{
    try{
        const {data}=await axios.get(url);//destructuring {}
        console.log(data);
         return data;
    }catch(err){

    }
};

let movies=await getMovies(URL);


const createElement=(element)=> document.createElement(element);


//functions to create movie cards
function getFilteredData(){
    filteredArrayofMovies=searchValue?.length>0 ?movies.filter(movie=>searchValue===movie.name.toLowerCase() ||searchValue===movie.director[0]?.name?.toLowerCase() || movie.actor.some(a=>a.name.toLowerCase()===searchValue)):movies;//else if no value typed return entire movies
    if(ratings>0){
        //so we are checking here if we have to show ratings filter on whole movies/or some specific movies
       filteredArrayofMovies=searchValue?.length>0?filteredArrayofMovies:movies;
       filteredArrayofMovies=filteredArrayofMovies.filter(movie=> movie.aggregateRating.ratingValue>=ratings);
    }
    //every time we search in input field ,it will also apply filters for rating also
    //firstly we get input filter,then we get ratings filter


    if(genreselected?.length>0){
        filteredArrayofMovies=searchValue?.length>0 || ratings>=7?filteredArrayofMovies:movies;
        filteredArrayofMovies=filteredArrayofMovies.filter(movie=>movie.genre.includes(genreselected));

    }

    
    
    return filteredArrayofMovies;
}

const createMovieCard=(movies)=>{
    for(let movie of movies){
        //creating a parent container
        const cardContainer=createElement("div");

        cardContainer.classList.add("shadow","card");

        //creating image container
        const imageContainer=createElement("div");
        imageContainer.classList.add("card-image-container");

        //creating card image
        const imageElement=createElement("img");
        imageElement.classList.add("card-image");
        imageElement.setAttribute("src",movie.image);
        imageElement.setAttribute("alt",movie.name);
        imageContainer.appendChild(imageElement);
        cardContainer.appendChild(imageContainer);

        //creating card-details container
        const cardDetails=createElement("div");
        cardDetails.classList.add("movie-details");

        //card title
        const titleE=createElement("p");
        titleE.classList.add("title");
        titleE.innerText=movie.name;
        cardDetails.appendChild(titleE);

     //card genre
        const genre=createElement("p");
        genre.classList.add("genre");
        genre.innerText=`Genre:${movie.genre}`;
        cardDetails.appendChild(genre);


        //ratings and length container
        const movieRating=createElement("div");
        movieRating.classList.add("ratings");


        //star rating
        const ratings=createElement("div");
        ratings.classList.add("star-rating");

         //star icons
        const starIcon=createElement("span");
        starIcon.classList.add("material-icons-outlined");
        starIcon.innerText="star";

        ratings.appendChild(starIcon);
        //ratings
        const ratingValue=createElement("span");
      ratingValue.innerText=movie.aggregateRating.ratingValue;
      ratings.appendChild(ratingValue);
         movieRating.appendChild(ratings);

    // length
    const length = createElement("p");
    length.innerText = `${movie.duration.slice(2)}`;

    movieRating.appendChild(length);
    cardDetails.appendChild(movieRating);
    cardContainer.appendChild(cardDetails);
     let linktag=createElement("a");
     linktag.setAttribute("href",movie.trailer?.embedUrl);
     linktag.setAttribute("target","_blank");
     linktag.classList.add("link");
     linktag.appendChild(cardContainer);

    parentElement.appendChild(linktag);


    }
}
function handleSearch(event){
   searchValue=event.target.value.toLowerCase();
   let filterBySearch=getFilteredData();
   parentElement.innerHTML="";//clear parentElement data
   createMovieCard(filterBySearch);
   


}
function debounce(callback,delay){
    let timerId;

    return (...args)=>{
        clearTimeout(timerId);
        timerId=setTimeout(()=>{
            callback(...args);
        },delay);
    };
}

function handleRatingSelector(event){
    ratings=event.target.value;
    let filterByRating=getFilteredData();
    parentElement.innerHTML="";
    createMovieCard(ratings?filterByRating:movies);


}
const debounceInput=debounce(handleSearch,500);
searchInput.addEventListener("keyup",debounceInput);//we want to show search results after some time delay 

movieRatings.addEventListener("change",handleRatingSelector);

//filter by genre;

const allgenres=movies.flatMap(movie=>movie.genre);
const uniqueGenres=[... new Set(allgenres)];
const availablegenres=uniqueGenres;
console.log(availablegenres);


for(let genre of availablegenres){
    const option=createElement("option");
    option.classList.add("option");
    option.setAttribute("value",genre);
    option.innerText=genre;
    movieGenres.appendChild(option);
}

function handleGenreSelect(event){
    genreselected=event.target.value;
    const  filterByGenre=getFilteredData();
    parentElement.innerHTML="";
    createMovieCard(genreselected?filterByGenre:movies);
}
movieGenres.addEventListener("change",handleGenreSelect);

createMovieCard(movies);