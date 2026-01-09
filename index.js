let xLabels = [];
let yTemps = [];

function AfficherGraphique() {

    const ctx = document.getElementById('myChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
          datasets: [{
            label: '# of Votes',
            data: [12, 19, 3, 5, 2, 3],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}
AfficherGraphique();

async function getData() {
    try {
        let response = await fetch('ZonAnn.Ts+dSST.csv');
        let data = await response.text();

        let table = data.split('\n').slice(1);
        table = table.slice(1);

        table.forEach(ligne => {
            let colonnes = ligne.split(',');
            let annee = colonnes[0];
            let temp =  colonnes[1];

            //ajout de l'année dans le tableau des xLabels
            xLabels.push(annee);
            //ajout de la température dans le tableau des yTemps
            yTemps.push(parseFloat(temp)+14);
            //yTemps est un tableau de string ! 
            //il faut convertir en réelq avant d'additionner

            console.log(annee,temp)
        });
    } catch (e) {
        console.log('Erreur : ');
        console.log(e);
    }
}

async function AfficherGraphique() {
    await getData();

    const ctx = document.getElementById('myChart');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: xLabels,
            datasets: [{
                label: 'Global average Temperature' , 
                data: yTemps,
                backgroundColor: ['rgba(255,99, 132, 0.2)'],
                borderColor: ['rgba(255, 99, 132, 1)'],
                borderWidth: 1
            }]  
        },
        options: {
            scales: {
                y: {
                    //beginAtZero: True,
                    min : 13,
                    ticks: {
                        //Include a degree sign in the ticks
                        callback: function(value, index, values) {
                            return value + '°';
                        }
                }
                }
            }
        }
    });
}