import * as School from '../module/schoolModule.js';


export const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    if (!name || !address || !latitude || !longitude) {
      return res.status(400).json({ message: "Missing fields" });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
      return res.status(400).json({ message: "Invalid coordinates" });
    }

    await School.createSchool(name, address, latitude, longitude);

    res.json({ message: "School added successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const listSchools = async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: "Location required" });
    }

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);

    if (isNaN(userLat) || isNaN(userLng)) {
      return res.status(400).json({ message: "Invalid coordinates" });
    }

    
    const schools = await School.getSchools()

    function getDistance(lat1, lon1, lat2, lon2) {
      const toRad = (value) => (value * Math.PI) / 180;
      const R = 6371; 

      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);

      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) *
          Math.cos(toRad(lat2)) *
          Math.sin(dLon / 2) ** 2;

      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      return R * c;
    }

    const result = schools.map((school) => {
      const distance = getDistance(
        userLat,
        userLng,
        Number(school.latitude),
        Number(school.longitude)
      );

      return {
        id: school.id,
        name: school.name,
        address: school.address,
        latitude: school.latitude,
        longitude: school.longitude,
        distance
      };
    });

    result.sort((a, b) => a.distance - b.distance);

    res.json(result);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};