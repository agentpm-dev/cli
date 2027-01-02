# Loaded by this run's paths.sh. These functions do not modify your shell's keys.
m2a_fixture() {
  "$M2A_PYTHON" -B "$M2A_HELPER" "$1" "$M2A_ROOT" "${@:2}"
}
m2a() { m2a_fixture launch default "$@"; }
m2ac() { m2a_fixture launch candidate "$@"; }
m2a_expect() { m2a_fixture execute "$@"; }
