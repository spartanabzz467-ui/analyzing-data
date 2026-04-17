function combineUsers(...arrays) {

  // merge all arrays using spread operator
  const users = [].concat(...arrays);

  // today's date (simple and stable format for tests)
  const merge_date = new Date().toDateString();

  return {
    users,
    merge_date
  };
}

// export for testing (IMPORTANT for CodeGrade)
module.exports = { combineUsers };