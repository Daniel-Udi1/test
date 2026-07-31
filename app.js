const users = [
  { name: "Alice", age: 15 },
  { name: "peter", age: 25 },
  { name: "musa", age: 67 },
  { name: "Davido", age: 18 },
  { name: "Eva", age: 12 },
  { name: "vic", age: 60 }
];

function groupUsersByAge(users) {
  return users.reduce(
    (groups, user) => {
      if (user.age < 18) {
        groups.minors.push(user);
      } else if (user.age < 60) {
        groups.adults.push(user);
      } else {
        groups.seniors.push(user);
      }
      return groups;
    },
    {
      minors: [],
      adults: [],
      seniors: []
    }
  );
}

const groupedUsers = groupUsersByAge(users);

console.log(groupedUsers);