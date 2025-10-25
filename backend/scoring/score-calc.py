import os
import json

def calculate_batter_points(player):
    """
    Calculate fantasy points for batters.
    Strikeouts subtract points (-1 each).
    """
    tb = player.get("tb", 0)
    bb = player.get("bb", 0)
    r = player.get("runs", 0)
    rbi = player.get("rbi", 0)
    sb = player.get("sb", 0)
    so = player.get("so", 0)

    # Apply scoring (using standard ESPN-style logic)
    points = (tb * 1) + (bb * 1) + (r * 1) + (rbi * 1) + (sb * 1) - (so * 1)
    return points


def calculate_pitcher_points(player):
    """
    Calculate fantasy points for pitchers.
    Strikeouts add points (+1 each).
    """
    ip = player.get("ip", 0)
    er = player.get("er", 0)
    w = player.get("wins", 0)
    l = player.get("losses", 0)
    sv = player.get("saves", 0)
    so = player.get("so", 0)
    h = player.get("hits_allowed", 0)
    bb = player.get("bb", 0)
    hd = player.get("holds", 0)

    # Apply scoring (standard ESPN-style)
    points = (ip * 3) + (so * 1) + (w * 2) + (sv * 5) + (hd * 2)
    points -= (er * 2) + (l * 2) + (h * 1) + (bb * 1)
    return points


def calculate_fantasy_points():
    """
    Load player stats, calculate points for each, and print results as JSON.
    """
    # Get the directory where this script is located
    base_dir = os.path.dirname(__file__)
    json_path = os.path.join(base_dir, '..', 'player-stats.json')

    with open(json_path, "r") as f:
        player_stats = json.load(f)

    results = []
    total_points = 0

    for player in player_stats:
        # Pitchers
        if player["position"] == "P":
            points = calculate_pitcher_points(player)

        # Batters
        else:
            hr = player.get("hr", 0)
            hits = player.get("hits", 0)

            # total bases calculation
            tb = (hits - hr) + (hr * 4)
            player["tb"] = tb

            points = calculate_batter_points(player)

        total_points += points

        results.append({
            "id": player["id"],
            "name": player["name"],
            "team": player["team"],
            "position": player["position"],
            "fantasy_points": round(points, 1)
        })

    # Print player breakdown
    print(json.dumps(results, indent=2))

    # Also print total team score (useful for testing / demo)
    print("\nTotal Team Fantasy Points:", round(total_points, 1))


if __name__ == "__main__":
    calculate_fantasy_points()
