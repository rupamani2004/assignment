// Q13 - Multi-Level Array and Object Destructuring

const people = [
  {
    name: "Alice",
    address: {
      city: "New York",
      street: { name: "Broadway", number: 123 }
    }
  },
  {
    name: "Bob",
    address: {
      city: "Los Angeles",
      street: { name: "Sunset Boulevard", number: 456 }
    }
  }
];

function getDetails(arr) {
  return arr.map(({ name, address: { city, street: { name: streetName } } }) => {
    return `${name} lives in ${city} on ${streetName}`;
  });
}

console.log(getDetails(people));
