const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all") //promice of responce
        .then(res => res.json()) //promice of data
        .then(json => displayLessons(json.data))
}

const displayLessons = (lessons) => {
    // 1.get the container & empty
    const levelContainer = document.getElementById("levelContainer")
    levelContainer.innerHTML = "";

    // 2. get into every lesson 
    for (let lesson of lessons) {
        // 3. create Element
        const btnDiv = document.createElement("div")
        btnDiv.innerHTML = `
            <button  class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i>Lesson- ${lesson.level_no}</button>
         
    `
        // 4. append into container

        levelContainer.append(btnDiv);

    }
};
loadLessons()