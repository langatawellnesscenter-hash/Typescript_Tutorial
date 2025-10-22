
class Person {
    name: string;
    age: number;
    
    constructor (name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hey my name is ${this.name} and I am ${this.age} years old.`)
    }
}

const john = new Person('John', 23);

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name
    } 

    speak() {
        console.log(`Hello, I found a dog named ${this.name} and I'm tryin to find out who the owner is.`)
    }

    roams() {
        console.log(`I think this dog is called a Bosco, but the villagers named it ${this.name}`)
    }
}

class Dog extends Animal {
    speaketh() {
        console.log(`The Dog called ${this.name} barks too loudly at night.`)
    }
}


class Foods {
    types: string;
    g_i_index: number;

    constructor(types: string, g_i_index: number) {
        this.types = types;
        this.g_i_index = g_i_index;
    }

    good_foods() {
        `Foods for diabetics are the ones with a GI Index of ${this.g_i_index} or lower. They are mainly ${this.types}`
    }
}

class veggies extends Foods {
    mineral_profile: string;

    constructor(types: string, g_i_index: number, mineral_profile: string) {
        super(types, g_i_index);
        this.mineral_profile = mineral_profile;
    }

    diet() {
        console.log(`According to the analysis that we did for you ${this.types} are not good for you, it has a GI Index of ${this.g_i_index}`)
    }
}

const sandras_diet = new veggies('Carbs', 55, 'folate, thiamine, B12')

sandras_diet.diet()

class Rectangle {
   private _width!: number;
   private _height!: number;

    constructor (width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    set width(value:number) {
        if (value <= 0) {
            throw new Error('Width must not be less than 1.')
        }
            this._width = value
    }

    get width():number {
        return this._width
    }

    set height(value:number) {
        if (value <= 0) {
            throw new Error('Height must not be less than 1.')
        }
            this._height = value
    }

    get height ():number {
        return this._height
    }

    get area():string {
        return `Area is ${this._width*this._height}`
    }

}

const myRectangle = new Rectangle(5, 10);
console.log(myRectangle.area);


// Create a class that can be used to calculate the area of a circle

class Circle {
    // private properties store the actual values of the circle. The _ parameter indicates that these properties can't be accessed outside the class.
    // The '!' operator tells Typescript that these will be assigned later

    private _diameter!: number;
    private _formula!: number;

    // constructor initializes the circle with diameter and the formula for getting the area

    constructor (diameter: number, formula: number) {
        // using this.diameter and this.formula calls the setter below which validates it before storing it in _diameter and _formula respectively.

        this.diameter = diameter;
        this.formula = formula;
    }

    // Setter checks the provided value for invalid negative numbers and sets _diameter accordingly

    set diameter(value:number) {
        if (value <= 0) {
            throw new Error ('diameter should be a positive')
        }
        this._diameter = value;
    }

    // Getter function returns the private _diameter value. This runs whenever someone accesses circle.diameter

    get diameter () {
        return this._diameter
    }

    // Setter function validates the value provided and sets _formula accordingly 

    set formula(value:number) {
        if(value<=0) {
            throw new Error('Value must be a positive number')
        }
        this._formula = value;
    }

    // Getter function returns the private _formula value. This runs whenever someone accesses circle formula

    get formula () {
        return this._formula;
    }

    // Get area function calculates the area based on the _diameter and _formula values provided

    get area ():string {
        return `Area of this circle is ${(this._diameter/2)**2*this._formula}`
    }


}

const standard_circle_area = new Circle(49, Math.PI)

console.log(standard_circle_area.area)

// Create an object of foods and their G.I Indexes
// Create a class that can be used to check which foods are good for diabetics
// It should use a setter function to validate the food then store the value - a boolean in the parameters 'good' or 'bad'

type FoodItem =
  | "wheat_based_products"
  | "fruits"
  | "over_ripened_fruits"
  | "sucrose"
  | "veggies"
  | "legumes"
  | "sweet_potatoes"
  | "wheat"
  | "chapati"
  | "cassave"
  | "soda"
  | "courgette"
  | "sweetPotato"
  | "roasted_sweet_potato"
  | "roasted_cassava"

type GI_Index = 
| "low_gi"
| "mid_gi"
| "high_gi"

const gi_index_object: Record<GI_Index, FoodItem[]> = {
    low_gi: [],
    mid_gi: [],
    high_gi: []
}

const food_items: Record<FoodItem, number> = {
    wheat_based_products: 75,
    fruits: 55,
    over_ripened_fruits: 80,
    sucrose: 78,
    veggies: 35,
    legumes: 45,
    sweet_potatoes: 55,
    wheat: 84,
    chapati: 77,
    cassave: 80,
    soda: 99,
    courgette: 15,
    sweetPotato: 50,
    roasted_sweet_potato: 63,
    roasted_cassava: 58
}



class Diabetic_food_check {
    private _food1!: FoodItem;
    private _food2!: FoodItem;

    constructor (food1: FoodItem, food2: FoodItem) {
        this.food1 = food1;
        this.food2 = food2;
    }

    set food1 (value: FoodItem) {
        if (value in food_items) {
            this._food1 = value;
        } else {
            throw new Error('Item does not exist in database')
        }
    }

    get food1 () {
        return this._food1
    }

    set food2 (value: FoodItem) {
        if (value in food_items) {
            this._food2 = value;
        } else {
            throw new Error('Item does not exist in database')
        };
    }

    get food2 () {
        return this._food2
    }

    get results ():string {


        const food_one = food_items[this._food1] > 50 ? 'bad' : 'good';
        const food_two = food_items[this._food2] > 50 ? 'bad' : 'good';

        return `${this._food1} are ${food_one} for you. ${this._food2} is ${food_two} for you.`
    }
}

class Full_report extends Diabetic_food_check {
    new_object: Record<FoodItem, number>

    constructor(food1: FoodItem, food2: FoodItem, new_object: Record<FoodItem, number>) {
        super(food1, food2);
        this.new_object = new_object
    }

    get full_reports():string {
        for (const key in this.new_object) {
            const value = this.new_object[key as FoodItem];
            if (value < 50) {
                gi_index_object.low_gi.push(key as FoodItem)
            } else if (value > 50 && value < 60) {
                gi_index_object.mid_gi.push(key as FoodItem)
            } else if (value >= 60) {
                gi_index_object.high_gi.push(key as FoodItem)
            } else {
                console.log(`${key} has an invalid value.`)
            }
        }

        const mini_report = `Low GI foods: ${gi_index_object.low_gi.map((item) => {return item})}, Mid GI foods: ${gi_index_object.high_gi.map(item => item)}, High GI foods:  ${gi_index_object.high_gi.map(item => item)}`

        return mini_report;
    }
}


const my_report = new Full_report("cassave", "courgette", food_items);

console.log(`Here's your report. ${my_report.results}. On top of this the following is a full list of foods, categorized. ${my_report.full_reports}`)