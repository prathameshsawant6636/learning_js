if (true) {
    let a = 10;
    const b = 20;
    var c = 30;
}

var d = 30;

if (true) {
    console.log("inside", d);
}

console.log("outside", d);

function college() {
    const collegeName = "Indira College of Commerce and Science";

    function dept() {
        let totalDept = 6;

        console.log(`At ${collegeName}, Prathamesh studies in a college with ${totalDept} departments`);
    }

    dept();
}

college();

if (true) {
    const house = "Prathamesh's House";

    function houseDetails() {
        const totalFloors = 2;

        console.log(`My house name is ${house} and it has total ${totalFloors} floors`);
    }

    houseDetails();
}

hospitalBill([500, 300, 550]);

function hospitalBill(day) {
    let totalBill = day[0] + day[1] + day[2];
    console.log(totalBill);
}

const jioPlans = function (plans) {
    let bestPlan = plans[2];
    console.log(bestPlan);
};

jioPlans([100, 149, 299]);