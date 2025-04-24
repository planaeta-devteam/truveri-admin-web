"use server";

import bcrypt from "bcrypt";

export const bcryptGenerator = async (data: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(data, salt);
};
