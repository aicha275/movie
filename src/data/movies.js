const movies = [
  {
    id: 1,
    title: "Interstellar",
    description: "A team travels through a wormhole in space.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 5,
    genre: "Sci-Fi",
    year: 2014,
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    featured: true,
  },

  {
    id: 2,
    title: "Joker",
    description: "Origin story of the Joker.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    rating: 4,
    genre: "Drama",
    year: 2019,
    trailer: "https://www.youtube.com/embed/zAGVQLHvwOY",
    featured: false,
  },

  {
    id: 3,
    title: "Avengers Endgame",
    description: "The Avengers assemble once more.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    rating: 5,
    genre: "Action",
    year: 2019,
    trailer: "https://www.youtube.com/embed/TcMBFSGVi1c",
    featured: false,
  },

  {
    id: 4,
    title: "Batman",
    description: "The dark knight protects Gotham.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    rating: 4,
    genre: "Action",
    year: 2022,
    trailer: "https://www.youtube.com/embed/mqqft2x_Aa4",
    featured: false,
  },

  {
    id: 5,
    title: "Inception",
    description: "A thief steals secrets through dreams.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 5,
    genre: "Sci-Fi",
    year: 2010,
    trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    featured: true,
  },

  {
    id: 6,
    title: "Spider-Man No Way Home",
    description: "Spider-Man faces villains from other universes.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    rating: 5,
    genre: "Marvel",
    year: 2021,
    trailer: "https://www.youtube.com/embed/JfVOs4VSpmA",
    featured: false,
  },

  {
    id: 7,
    title: "Breaking Bad",
    description: "A chemistry teacher becomes a drug kingpin.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    rating: 5,
    genre: "Series",
    year: 2008,
    trailer: "https://www.youtube.com/embed/HhesaQXLuRY",
    featured: true,
  },

  {
    id: 8,
    title: "Peaky Blinders",
    description: "A gangster family in Birmingham after WWI.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
    rating: 4,
    genre: "Crime",
    year: 2013,
    trailer: "https://www.youtube.com/embed/oVzVdvGIC7U",
    featured: false,
  },

  {
    id: 9,
    title: "Stranger Things",
    description: "Kids uncover supernatural mysteries.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    rating: 5,
    genre: "Horror",
    year: 2016,
    trailer: "https://www.youtube.com/embed/b9EkMc79ZSU",
    featured: false,
  },

  {
    id: 10,
    title: "The Witcher",
    description: "A monster hunter struggles in a dark world.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
    rating: 4,
    genre: "Fantasy",
    year: 2019,
    trailer: "https://www.youtube.com/embed/ndl1W4ltcmg",
    featured: false,
  },

  {
    id: 11,
    title: "Fast X",
    description: "Dom Toretto faces a deadly enemy.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
    rating: 3,
    genre: "Action",
    year: 2023,
    trailer: "https://www.youtube.com/embed/32RAq6JzY-w",
    featured: false,
  },

  {
    id: 12,
    title: "John Wick 4",
    description: "John Wick fights for freedom.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    rating: 5,
    genre: "Action",
    year: 2023,
    trailer: "https://www.youtube.com/embed/qEVUtrk8_B4",
    featured: true,
  },

  {
    id: 13,
    title: "The Dark Knight",
    description: "Batman battles the Joker in Gotham City.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 5,
    genre: "Action",
    year: 2008,
    trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
    featured: true,
  },

  {
    id: 14,
    title: "Money Heist",
    description: "A criminal mastermind plans the perfect robbery.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    rating: 4,
    genre: "Crime",
    year: 2017,
    trailer: "https://www.youtube.com/embed/_InqQJRqGW4",
    featured: false,
  },

  {
    id: 15,
    title: "The Last of Us",
    description: "A man and a girl survive a deadly pandemic.",
    posterURL:
      "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
    rating: 5,
    genre: "Drama",
    year: 2023,
    trailer: "https://www.youtube.com/embed/uLtkt8BonwM",
    featured: true,
  },
];

export default movies;