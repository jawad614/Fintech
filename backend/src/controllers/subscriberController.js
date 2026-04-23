import Subscriber from "../models/Subscriber.js";

export const subscribe = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !/^\S+@\S+\.\S+$/.test(email))
      return res.status(400).json({ success: false, message: "Sahi email dein" });

    await Subscriber.findOneAndUpdate({ email }, { email, active: true }, { upsert: true, new: true });

    return res.status(201).json({ success: true, message: "Newsletter subscription successful!" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getAllSubscribers = async (req, res) => {
  try {
    const data = await Subscriber.find({ active: true }).sort({ createdAt: -1 });
    return res.json({ success: true, data, total: data.length });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
