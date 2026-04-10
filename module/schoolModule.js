import db from "../config/db.js";

export const createSchool = async (name, address, latitude,  longitude) => {
    return db.execute('INSERT INTO schools (name, address, latitude,  longitude) VALUES (?, ?, ? , ?)', [name, address, latitude,  longitude])
}

export const getSchools = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM schools", (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};