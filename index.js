function combineUsers(...arrays) {

  // Ensure only arrays are processed
  const validArrays = arrays.filter(arr => Array.isArray(arr));

  // Merge all arrays using spread operator
  const users = [].concat(...validArrays);

  // Generate today's date
  const merge_date = new Date().toISOString().split("T")[0];

  // Return required object structure
  const combinedObject = {
    users: users,
    merge_date: merge_date
  };

  return combinedObject;
}

// Export for testing
module.exports = {
  combineUsers
};