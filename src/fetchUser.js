import axios from "axios";

async function fetchData() {
    try {
        let response = []
        response = (await axios.get('https://jsonplaceholder.typicode.com/users')).data;
        for (const i in response) {
            console.log('Name:' ,response[i].name)
            if (i == 4) break;
        }
        
        
    } catch (err) {
        console.error('Error fetching data..', err)
    }
}

fetchData()