-- Baseline HQ Buttons: lets OBS hotkeys (and a Stream Deck) run Baseline HQ, whichever window is open.
-- In OBS: Tools > Scripts > + > pick this file. Change any key under Settings > Hotkeys (search "HQ").
local obs = obslua

local BUTTONS = {
  { "hq_next",      "HQ: Next",                       "n",          "OBS_KEY_F13" },
  { "hq_back",      "HQ: Back",                       "b",          "OBS_KEY_F14" },
  { "hq_games",     "HQ: Games",                      "ArrowUp",    "OBS_KEY_F15" },
  { "hq_team",      "HQ: Me + team",                  "ArrowDown",  "OBS_KEY_F16" },
  { "hq_solo",      "HQ: Just me",                    "0",          "OBS_KEY_F17" },
  { "hq_left",      "HQ: Me left",                    "ArrowLeft",  "OBS_KEY_F18" },
  { "hq_right",     "HQ: Me right",                   "ArrowRight", "OBS_KEY_F19" },
  { "hq_act",       "HQ: Lock it in / Play or pause", "act",        "OBS_KEY_F20" },
  { "hq_play",      "HQ: Big play",                   "h",          "OBS_KEY_F21" },
  { "hq_confetti",  "HQ: Confetti",                   "c",          "OBS_KEY_F22" },
  { "hq_fireworks", "HQ: Fireworks",                  "f",          "OBS_KEY_F23" },
  { "hq_clear",     "HQ: Clear screen",               "clear",      "OBS_KEY_F24" },
}
local ids = {}

local function send(key)
  local sources = obs.obs_enum_sources()
  if sources == nil then return end
  for _, src in ipairs(sources) do
    if obs.obs_source_get_unversioned_id(src) == "browser_source" then
      local settings = obs.obs_source_get_settings(src)
      local url = obs.obs_data_get_string(settings, "url")
      obs.obs_data_release(settings)
      if string.find(url, "tools/show/screen", 1, true) then
        local cd = obs.calldata_create()
        obs.calldata_set_string(cd, "eventName", "hqkey")
        obs.calldata_set_string(cd, "jsonString", '{"k":"' .. key .. '"}')
        obs.proc_handler_call(obs.obs_source_get_proc_handler(src), "javascript_event", cd)
        obs.calldata_destroy(cd)
        break
      end
    end
  end
  obs.source_list_release(sources)
end

function script_description()
  return "Baseline HQ Buttons. Runs Baseline HQ from hotkeys or a Stream Deck, whichever window is open."
end

function script_load(settings)
  for _, b in ipairs(BUTTONS) do
    local name, label, key, default = b[1], b[2], b[3], b[4]
    local id = obs.obs_hotkey_register_frontend(name, label, function(pressed)
      if pressed then send(key) end
    end)
    ids[name] = id
    local saved = obs.obs_data_get_array(settings, name)
    if saved ~= nil and obs.obs_data_array_count(saved) > 0 then
      obs.obs_hotkey_load(id, saved)
    else
      local d = obs.obs_data_create_from_json('{"k":[{"key":"' .. default .. '"}]}')
      local arr = obs.obs_data_get_array(d, "k")
      obs.obs_hotkey_load(id, arr)
      obs.obs_data_array_release(arr)
      obs.obs_data_release(d)
    end
    if saved ~= nil then obs.obs_data_array_release(saved) end
  end
end

function script_save(settings)
  for name, id in pairs(ids) do
    local arr = obs.obs_hotkey_save(id)
    obs.obs_data_set_array(settings, name, arr)
    obs.obs_data_array_release(arr)
  end
end
