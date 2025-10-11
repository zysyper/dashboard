export const rows = [
  { id: 1, registerId: 123512, name: "Jon Snow", age: 35, phone: "01012345678", email: "jon.snow@gmail.com", address: "Winterfell Castle", city: "North", zipCode: "11111" },
  { id: 2, registerId: 123456, name: "Arya Stark", age: 18, phone: "01198765432", email: "arya.stark@yahoo.com", address: "Braavos Street", city: "Braavos", zipCode: "22222" },
  { id: 3, registerId: 654789, name: "Sansa Stark", age: 28, phone: "01234567890", email: "sansa.stark@hotmail.com", address: "King’s Landing", city: "Westeros", zipCode: "33333" },
  { id: 4, registerId: 789123, name: "Tyrion Lannister", age: 39, phone: "01567893456", email: "tyrion@gmail.com", address: "Casterly Rock", city: "Westeros", zipCode: "44444" },
  { id: 5, registerId: 852963, name: "Daenerys Targaryen", age: 30, phone: "01098761234", email: "dany@yahoo.com", address: "Dragonstone", city: "Valyria", zipCode: "55555" },
  { id: 6, registerId: 741258, name: "Bran Stark", age: 20, phone: "01122334455", email: "bran@gmail.com", address: "Winterfell", city: "North", zipCode: "66666" },
  { id: 7, registerId: 963852, name: "Khal Drogo", age: 40, phone: "01066778899", email: "drogo@hotmail.com", address: "Dothraki Sea", city: "Essos", zipCode: "77777" },
  { id: 8, registerId: 159357, name: "Cersei Lannister", age: 42, phone: "01299887766", email: "cersei@gmail.com", address: "Red Keep", city: "King’s Landing", zipCode: "88888" },
  { id: 9, registerId: 357159, name: "Joffrey Baratheon", age: 19, phone: "01511223344", email: "joffrey@yahoo.com", address: "Red Keep", city: "Westeros", zipCode: "99999" },
];

export const columns = [
  { field: "id", headerName: "ID", width:77 ,headerAlign: "center", align: "center"},
  { field: "registerId", headerName: "Register Id", flex: 1 ,headerAlign: "center", align: "center"},
  { field: "name", headerName: "Name", flex: 1 ,headerAlign: "center", align: "center"},
  { field: "age", headerName: "Age", type: "number", width:77 ,headerAlign: "center", align: "center"},
  { field: "phone", headerName: "Phone", flex: 1 ,headerAlign: "center", align: "center"},
  { field: "email", headerName: "Email", flex: 1.5 ,headerAlign: "center", align: "center"},
  { field: "address", headerName: "Address", flex: 1.5 ,headerAlign: "center", align: "center"},
  { field: "city", headerName: "City", flex: 1 ,headerAlign: "center", align: "center"},
  { field: "zipCode", headerName: "Zip Code", flex: 0.8 ,headerAlign: "center", align: "center" },
];
