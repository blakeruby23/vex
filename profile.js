async function loadProfile() {
  const {
    data: { user },
    error: authError
  } = await supabaseClient.auth.getUser();

  if (authError || !user) {
    window.location.href = "access.html";
    return;
  }

  const { data: profile, error: profileError } =
    await supabaseClient
      .from("profiles")
      .select("id, username, bio, avatar_url, total_points")
      .eq("id", user.id)
      .single();

  if (profileError || !profile) {
    console.error("Profile error:", profileError);
    return;
  }

  const { data: completions, error: completionError } =
    await supabaseClient
      .from("mission_completions")
      .select("mission_id, completed_at")
      .eq("user_id", user.id)
      .order("completed_at", { ascending: false });

  if (completionError) {
    console.error("Missions error:", completionError);
    return;
  }

  const { data: missions } = await supabaseClient
    .from("missions")
    .select("id, title, category, points");

  document.getElementById("profileName").textContent =
    profile.username || "Explorer";

  document.getElementById("profileBio").textContent =
    profile.bio || "A new adventure begins here.";

  document.getElementById("profilePoints").textContent =
    profile.total_points || 0;

  document.getElementById("profileMissions").textContent =
    completions.length;

  const avatar = document.getElementById("profileAvatar");

  if (profile.avatar_url) {
    const image = document.createElement("img");
    image.src = profile.avatar_url;
    image.alt = "Profile avatar";
    image.className = "profile-avatar-image";
    avatar.replaceChildren(image);
  } else {
    avatar.textContent =
      (profile.username || "V").charAt(0).toUpperCase();
  }

  const achievements = [];

  const xp = profile.total_points || 0;

  if (xp >= 1000) achievements.push("🌟 VEX Explorer");
  if (xp >= 5000) achievements.push("🔥 Rising Legend");
  if (xp >= 10000) achievements.push("💎 VEX Elite");

  const achievementsContainer =
    document.getElementById("profileAchievements");

  achievementsContainer.replaceChildren();

  if (achievements.length === 0) {
    achievementsContainer.textContent =
      "Your first achievement is waiting.";
  } else {
    achievements.forEach(name => {
      const item = document.createElement("div");
      item.className = "achievement-card";
      item.textContent = name;
      achievementsContainer.appendChild(item);
    });
  }

  const activityContainer =
    document.getElementById("profileActivity");

  activityContainer.replaceChildren();

  if (!completions.length) {
    activityContainer.textContent =
      "Your completed missions will appear here.";
    return;
  }

  completions.forEach(completion => {
    const mission = missions?.find(
      item => item.id === completion.mission_id
    );

    if (!mission) return;

    const item = document.createElement("div");
    item.className = "activity-card";

    const title = document.createElement("h3");
    title.textContent = mission.title;

    const category = document.createElement("p");
    category.textContent = mission.category;

    const points = document.createElement("span");
    points.textContent = `+${mission.points} XP`;

    item.append(title, category, points);
    activityContainer.appendChild(item);
  });
}

loadProfile();
